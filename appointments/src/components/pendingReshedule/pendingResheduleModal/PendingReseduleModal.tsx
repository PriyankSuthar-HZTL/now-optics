import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  AlertColor,
  TableSortLabel,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Order,
  PendingReshedulePropsDTO,
  StoreDataDTO,
} from "../../../types/appointments.types";
import React, {
  FunctionComponent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./PendingReseduleModal.module.scss";
import Image from "next/image";
import editTableRowIcon from "../../../../../assets/Images/icons/editIcon.svg";

import { PendingRescheduleConstants } from "../../../constants/pendingReschedule.constants";
import AppointmentModal from "../../common/AppointmentsModal/AppointmentModal";
import { TableQueryParamsDTO } from "../../../../../host/src/types/TableFilter.types";
import {
  getAppointmentStatusesManual,
  getPendingRescheduleGrid,
  updateAppointmentStatus,
} from "../../../service/appointments.service";
import {
  PendingRescheduleDTO,
  SchedulerSetUpStatusManualDTO,
} from "../../../types/appointmentsService.types";

import { useSnackBar } from "../../../context/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
  DATE_TIME_FORMAT,
  APPOINTMENT_SELECT_STORE_ACTION,
} from "../../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import dayjs from "dayjs";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import dynamic from "next/dynamic";

import { SideBarContext } from "../../../context/SideBarStateContext";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";

import { SchedulerStoreSelectActionTypeDTO } from "../../../../../host/src/types/SideBar.types";

import useTableFilter from "../../../../../host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../host/src/types/TableFilter.types";
import Link from "next/link";
import { formatPhonNumber } from "@/utils/formatText";
import { useAppSelector } from "../../../../../host/src/store/useStore";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import { Permission } from "@/constants/appointments-permission.constants";
import { ShedulerSlotOptionsConstant } from "@/constants/shedulerSlotOptions.constants";
import { SchedulerCustomItemConstants } from "@/constants/schedulerCustomItem.constants";

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function PendingReseduleModal(props: PendingReshedulePropsDTO) {
  const { open, handleClose } = props;
  const [editMenu, setEditMenu] = useState<boolean>(false);
  const rowRef = useRef<HTMLButtonElement>(null);
  const [anchorForEditMenu, setAnchorForEditMenu] =
    useState<null | HTMLElement>(null);
  const editMenuRef = useRef<HTMLDivElement>(null);
  const [selectedRow, setSelectedRow] = useState<PendingRescheduleDTO | null>(
    null
  );
  // Pagination related data;
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [totalRowCount, setTotalRowCount] = useState<number>(0);

  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [pendingReschedulesData, setPendingReschedulesData] = useState<
    PendingRescheduleDTO[]
  >([]);

  const [isCancelAllowed, setIsCancelAllowed] = useState<boolean>(false);
  const [statusList, setStatusList] = useState<
    SchedulerSetUpStatusManualDTO[] | null
  >(null);

  const { selectedStoreId, storeData } = useContext(SideBarContext);

  const {
    setAppointmentId,
    setOpenCloseRescheduleModal,
    setSelectedStoreData,
    setActionType,
  } = useContext(ChangeStoreAppReschedulerContext);

  // For filter filter to the table.
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PendingRescheduleConstants.HEADINGS, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const { showSnackBar } = useSnackBar();

  //Get apppointments status list or map the list;

  const getAppointmentStatusesList = async () => {
    await getAppointmentStatusesManual()
      .then((response) => {
        const statusList = response?.data?.Result;
        setStatusList(statusList);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  };

  useEffect(() => {
    if (open) {
      getAppointmentStatusesList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const canceledStatus = statusList?.filter(
      (item: SchedulerSetUpStatusManualDTO) => item.Code === "Canceled"
    );
    if (canceledStatus?.length) {
      canceledStatus.length && setIsCancelAllowed(true);
    } else {
      setIsCancelAllowed(false);
    }
  }, [statusList]);

  const handlePendingResModalClose = () => {
    setPendingReschedulesData([]);
    handleClose();
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const getPendingReschedulesData = useCallback(() => {
    if (selectedStoreId) {
      const storeId = Number(selectedStoreId);
      const params: TableQueryParamsDTO = {
        pageNumber: page + 1,
        pageSize: rowsPerPage,
      };

      if (orderBy) {
        const sortDescending = order === "desc";
        params.sortField = orderBy;
        params.sortDescending = sortDescending;
      } else {
        delete params.sortField;
        delete params.sortDescending;
      }

      if (filters) {
        params.filters = filters;
      } else {
        delete params.filters;
      }

      getPendingRescheduleGrid(storeId, params)
        .then((response) => {
          const data = response?.data?.Result;
          setPendingReschedulesData(data?.Results);
          setTotalRowCount(data?.RowCount);
        })
        .catch((error) => {
          setPendingReschedulesData([]);
          setTotalRowCount(0);
          setPage(0);
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, selectedStoreId, order, orderBy, filters]);

  useEffect(() => {
    if (open) {
      getPendingReschedulesData();
    }
  }, [getPendingReschedulesData, open]);

  const [editAppointmentPermisison] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.EDIT_POS_APPOINTMENT],
    })
  ) as boolean[];

  const handleEditMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    row: PendingRescheduleDTO
  ) => {
    setSelectedRow(row);
    if (event?.target) {
      setAnchorForEditMenu(event.target as HTMLElement);
      setEditMenu(true);
    }
  };

  const handleCloseEditMenu = () => {
    setSelectedRow(null);
    setAnchorForEditMenu(null);
    setEditMenu(false);
  };

  /* handleRescheduleClick function will set the data to the context ChangeStoreAppReschedulerContext, 
  type of action RESCHEDULE, appointementId & storeData 
  & Open the reschedule modal for the slot selction 
  */

  const handleRescheduleClick = () => {
    setEditMenu(false);
    handlePendingResModalClose();
    setActionType(
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
    );
    setAppointmentId(selectedRow?.Id as number);
    setSelectedStoreData(storeData as StoreDataDTO);
    setOpenCloseRescheduleModal(true);
  };

  const handleCancelMenuClick = async () => {
    if (!selectedRow?.Id || !statusList) return;

    const canceledStatus = statusList.find(
      (item: SchedulerSetUpStatusManualDTO) => item.Code === "Canceled"
    );

    if (!canceledStatus) return;

    try {
      const response = await updateAppointmentStatus(
        Number(selectedRow.Id),
        Number(canceledStatus.Id)
      );
      showSnackBar(
        response.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseEditMenu();
    } catch (error: any) {
      showSnackBar(
        error.response?.data.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const modalContent = (
    <Box className={styles.pendingRescheduleWrapper}>
      <Box className="iris_table">
        <TableContainer className={styles.pendingRescheduleTableContainer}>
          <Table
            aria-label="pending-reschedule"
            className={styles.pendingRescheduleTable}
          >
            <TableHead className={styles.pendingRescheduleTableHead}>
              <TableRow>
                {PendingRescheduleConstants.HEADINGS.map((header, index) => (
                  <TableCell className="tableHeadContent" key={index}>
                    <Box className="textIconWrapper">
                      {header.isSort ? (
                        <Box
                          className="tableHeadIcons"
                          onClick={(e) => handleRequestSort(e, header?.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">
                              {header?.name}
                            </span>
                          </TableSortLabel>
                        </Box>
                      ) : (
                        <span className="tableHeadText">{header?.name}</span>
                      )}

                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                          data-testid={`filter-icon-${header.id}`}
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </div>
                      ) : null}
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody className={styles.pendingRescheduleTableBody}>
              {pendingReschedulesData.map((row: PendingRescheduleDTO) => (
                <TableRow key={row?.Id}>
                  <TableCell className="tableRowContent">
                    {!!row?.AppointmentTime
                      ? dayjs(new Date(row.AppointmentTime)).format(
                          DATE_TIME_FORMAT
                        )
                      : ""}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    <Link
                      target="_blank"
                      href={`/patient/${row?.PatientId}`}
                      className={styles.link}
                    >
                      {row?.PatientName}
                    </Link>
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row?.Reference}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {formatPhonNumber(row?.PhoneNumber)}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row?.AppointmentType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row?.OnSiteDoctor ? "Yes" : "No"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row?.ReasonForInHouseDoctorVisit}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    <Box className={"actionIconWrapper"}>
                      {editAppointmentPermisison ? (
                        <IconButton
                          className={styles.actionIconButton}
                          onClick={(e) => handleEditMenuOpen(e, row)}
                          ref={rowRef}
                        >
                          <Image
                            src={editTableRowIcon}
                            alt="edit-icon"
                            height={18}
                            width={18}
                          />
                        </IconButton>
                      ) : (
                        <></>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {!!!pendingReschedulesData || !pendingReschedulesData?.length ? (
                <TableRow>
                  <TableCell colSpan={9} className={styles.noDataFoundWrapper}>
                    <Typography>{NO_RECORD_FOUND}</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                <></>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {pendingReschedulesData?.length > 0 && (
          <CustomTablePagination
            rowsPerPage={rowsPerPage}
            setRowsPerPage={rowsPerPageChange}
            page={page}
            setPage={setPage}
            dataCount={totalRowCount}
          />
        )}

        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods?.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
          />
        ) : null}
      </Box>
      <Menu
        className={styles.cancelRescheduleMenu}
        id="pending-reschedule-cancel-options"
        aria-labelledby="pending-reschedule-cancel-reschedule-button"
        anchorEl={anchorForEditMenu}
        open={editMenu}
        onClose={handleCloseEditMenu}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        sx={{ marginRight: "80px" }}
        ref={editMenuRef}
      >
        <MenuItem className={styles.menuItem} onClick={handleRescheduleClick}>
          {ShedulerSlotOptionsConstant.RESHUDULE}
        </MenuItem>
        {isCancelAllowed && (
          <MenuItem className={styles.menuItem} onClick={handleCancelMenuClick}>
            {SchedulerCustomItemConstants.CANCEL}
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
  return (
    <>
      <AppointmentModal
        open={open}
        handleClose={handlePendingResModalClose}
        modalHeading={PendingRescheduleConstants.PENDING_RESCHEDULE}
        modalConent={modalContent}
        customClass={styles.pendingRescheduleModalWrapper}
        footerContent={null}
      />
    </>
  );
}

export default PendingReseduleModal;
