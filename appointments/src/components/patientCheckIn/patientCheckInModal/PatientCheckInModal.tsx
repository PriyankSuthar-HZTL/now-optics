import {
  PatientCheckInModalPropsDTO,
  Order,
  ChangeStatusChecBoxEleDTO,
} from "../../../types/appointments.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  IconButton,
  Menu,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TableSortLabel,
} from "@mui/material";
import React, {
  useState,
  useCallback,
  useEffect,
  useContext,
  FunctionComponent,
} from "react";
import styles from "./PatientCheckInModal.module.scss";
import { PatientCheckInConstants } from "../../../constants/patientCheckIn.constants";
import Image from "next/image";
import newIndicatorIcon from "../../../../../assets/Images/icons/newIndicatorIcon.svg";
import AppointmentModal from "../../../components/common/AppointmentsModal/AppointmentModal";
import dynamic from "next/dynamic";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import {
  getPatientCheckInGrid,
  sendEmailConfirmation,
  updateAppointmentStatus,
} from "../../../service/appointments.service";
import { TableQueryParamsDTO } from "../../../../../host/src/types/TableFilter.types";
import { PatientCheckInDTO } from "../../../types/appointmentsService.types";
import Link from "next/link";

import { useSnackBar } from "../../../context/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
} from "../../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import dayjs from "dayjs";
import { SideBarContext } from "../../../context/SideBarStateContext";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";

import useTableFilter from "../../../../../host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../host/src/types/TableFilter.types";
import { useRouter } from "next/router";
import { formatPhonNumber } from "@/utils/formatText";
import { AppointmentsSetupDataContext } from "@/context/AppointmentsSetupDataContext";
import { AddEditAppointmentContext } from "@/context/AddEditAppointmentContext";
import { useAppSelector } from "../../../../../host/src/store/useStore";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import { Permission } from "@/constants/appointments-permission.constants";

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

const PatientCheckInModal = (props: PatientCheckInModalPropsDTO) => {
  const { open, handleClose } = props;
  const [changeStatusShow, setchangeStatusShow] = useState<boolean>(false);
  const [statusValue, setStatusValue] = useState("");
  const [selectedDataRow, setSelectedDataRow] =
    useState<PatientCheckInDTO | null>(null);

  const [achorForchangStatus, setAchorForchangStatus] =
    React.useState<null | HTMLElement>(null);
  const [statusCheckBoxList, setStatusCheckBoxList] = useState<
    ChangeStatusChecBoxEleDTO[]
  >([]);

  // Pagination related data;
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [totalRowCount, setTotalRowCount] = useState<number>(0);
  const [patientCheckInData, setPatientCheckInData] = useState<
    PatientCheckInDTO[]
  >([]);

  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");

  const { selectedStoreId } = useContext(SideBarContext);

  const router = useRouter();

  // For filter filter to the table.
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PatientCheckInConstants.HEADINGS, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { appointmentStatusList, getAppointmentStatuses } = useContext(
    AppointmentsSetupDataContext
  );
  const { setIsChanged } = useContext(AddEditAppointmentContext);

  const handleStatusChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event?.target && !event.target?.name) return;

    const checkBoxListData = statusCheckBoxList;
    let updatedStatusBoxList = checkBoxListData?.map(
      (item: ChangeStatusChecBoxEleDTO) => {
        if (item.name === event.target.name) {
          return {
            ...item,
            isChecked: event.target?.checked,
          };
        } else {
          return {
            ...item,
            isChecked: false,
          };
        }
      }
    );

    setStatusCheckBoxList(updatedStatusBoxList);
    //If checked is true, just go ahead and mark the status as checked and set the status value to that Id.
    if (event.target?.checked) {
      setStatusValue(event.target.value);
    } else {
      //If checked is false,set statusValue to current status from API data.
      setStatusValue(String(selectedDataRow?.AppointmentStatusId));
    }
  };

  const handleChooseStatusOpen = (
    event: React.MouseEvent<HTMLElement>,
    row: PatientCheckInDTO
  ) => {
    const target = event?.target as HTMLElement;
    if (!target?.parentElement?.parentElement) return;

    setSelectedDataRow(row);
    setAchorForchangStatus(target.parentElement.parentElement as HTMLElement);
    setStatusValue(String(row?.AppointmentStatusId));
    setchangeStatusShow(true);
  };

  const handleChooseStatusClose = () => {
    setchangeStatusShow(false);
    setSelectedDataRow(null);
    setStatusValue("");
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const { showSnackBar } = useSnackBar();

  const getPatientCheckInData = useCallback(() => {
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
      getPatientCheckInGrid(storeId, params)
        .then((response) => {
          const data = response?.data?.Result;
          setPatientCheckInData(data?.Results);
          setTotalRowCount(data?.RowCount);
        })
        .catch((error) => {
          setPatientCheckInData([]);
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
    if (open && !appointmentStatusList) {
      // if list is not loaded already;
      getAppointmentStatuses();
    } else if (!!appointmentStatusList) {
      const checkBoxData = appointmentStatusList?.map((item) => {
        return {
          name: item.Description,
          id: item?.Id,
          isChecked: Number(statusValue) === item?.Id,
        };
      });
      setStatusCheckBoxList(checkBoxData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open && appointmentStatusList && statusValue]);

  useEffect(() => {
    if (open) {
      getPatientCheckInData();
    }
  }, [getPatientCheckInData, open]);

  const handleStatusChangeUpdate = async () => {
    if (!selectedDataRow || !statusValue) return;

    try {
      const response = await updateAppointmentStatus(
        selectedDataRow.Id,
        Number(statusValue)
      );
      showSnackBar(
        response.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleChooseStatusClose();
      getPatientCheckInData();
      setStatusValue("");
      setIsChanged(true);
    } catch (error: any) {
      showSnackBar(
        error.response?.data.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleSendEmail = (appointmentId: number) => {
    if (appointmentId) {
      sendEmailConfirmation(appointmentId)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleViewIntakeRedirect = (intakeId: number, patientId: number) => {
    // TODO: It should ideally open patient file -> medical form tab (as per Neha ma'am)
    router.push(
      {
        pathname: `/patient/${patientId}`,
        query: { tabPanelSelectedIndex: 12 },
      },
      `/patient/${patientId}`
    );
  };

  const [sendEmailPermisison, changeStatusPermisison] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: [
          Permission.SEND_EMAIL_CONFIRMATION,
          Permission.CHANGE_APPOINTMENT_STATUS,
        ],
      })
  ) as boolean[];

  const table = (
    <Box className={styles.patientCheckInTableWrapper}>
      <Box className="iris_table">
        <TableContainer className={styles.patientCheckInTableContainer}>
          <Table
            aria-label="patient-check-in-table"
            className={styles.patientCheckInTable}
          >
            <TableHead className={styles.patientCheckInTableHead}>
              <TableRow>
                {PatientCheckInConstants.HEADINGS.map((header, index) => (
                  <TableCell className="tableHeadContent" key={index}>
                    <Box className="textIconWrapper">
                      {header?.isSort && (
                        <Box
                          className="tableHeadIcons"
                          onClick={(e) => handleRequestSort(e, header?.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <Typography className={"tableHeadText"}>
                              {header.name}
                            </Typography>
                          </TableSortLabel>
                        </Box>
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
            <TableBody className={styles.patientCheckInTableBody}>
              {patientCheckInData?.map((row: PatientCheckInDTO) => (
                <TableRow
                  key={row.Id}
                  className={`${styles.tableRow} ${
                    row.AppointmentStatus === "Canceled" ? styles.activeRow : ""
                  }`}
                >
                  <TableCell className="tableRowContent">
                    <Box
                      className={styles.textCenter}
                      id={`${row.Id}${row.AppointmentStatus}`}
                    >
                      {row.AppointmentStatus}
                      {changeStatusPermisison ? (
                        <IconButton
                          aria-label="edit-status"
                          onClick={(e) => handleChooseStatusOpen(e, row)}
                          className={styles.editIconButton}
                        >
                          <IconSVG
                            width="15"
                            height="14"
                            viewBox="0 0 15 14"
                            fill="#7B7E7B"
                            name="pencil_icon"
                          />
                        </IconButton>
                      ) : (
                        <></>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row?.AppointmentTime
                      ? dayjs(row?.AppointmentTime).format("hh:mm A")
                      : ""}
                  </TableCell>
                  <TableCell className={`tableRowContent `}>
                    <Link
                      target="_blank"
                      href={`/patient/${row?.PatientId}`}
                      className={styles.link}
                    >
                      <div className={styles.textCenter}>
                        {row.FirstName}
                        {row.IsNewPatient && (
                          <Image
                            src={newIndicatorIcon}
                            alt="new-icon"
                            height={16}
                            width={34.45}
                          />
                        )}
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.LastName}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {!!row?.Dob ? dayjs(row.Dob).format("MM/DD/YYYY") : "-"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {formatPhonNumber(row?.PrimaryPhoneWithIsd)}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.AppointmentType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {!!row.DoctorReason ? row.DoctorReason : "_"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    <Box className={`${styles.textCenter} actionIconWrapper`}>
                      <span className={`${styles.secondaryTextColor}`}>
                        {row.IsIntakeComplete ? "Yes" : "No"}
                      </span>
                      {row.IsIntakeComplete ? (
                        <>
                          <Button
                            variant="text"
                            className={styles.intakeFormActionButton}
                            onClick={() =>
                              handleViewIntakeRedirect(
                                row.IntakeId,
                                row.PatientId
                              )
                            }
                          >
                            {PatientCheckInConstants.VIEW_INTAKE}
                          </Button>
                        </>
                      ) : sendEmailPermisison ? (
                        <Button
                          variant="text"
                          className={styles.intakeFormActionButton}
                          onClick={() => handleSendEmail(row.Id)}
                        >
                          {PatientCheckInConstants.RESEND_EMAIL}
                        </Button>
                      ) : (
                        <></>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}

              {!!!patientCheckInData || !patientCheckInData?.length ? (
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
      </Box>
      {patientCheckInData?.length > 0 && (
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
  );

  const patientCheckInModalClose = () => {
    setPatientCheckInData([]);
    handleClose();
  };

  return (
    <>
      <AppointmentModal
        open={open}
        handleClose={patientCheckInModalClose}
        modalHeading={PatientCheckInConstants.PATIENT_CHEK_IN}
        modalConent={table}
        footerContent={null}
        customClass={styles.patientCheckInModalWrapper}
      />
      <Menu
        className={styles.changeStatusMenu}
        id="change-status-options"
        aria-labelledby="change-status-options-button"
        anchorEl={achorForchangStatus}
        open={changeStatusShow}
        onClose={handleChooseStatusClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box>
          <FormControl className={styles.changeStatusFormControl} fullWidth>
            <FormGroup>
              {statusCheckBoxList?.map(
                (statusItem: ChangeStatusChecBoxEleDTO) => (
                  <FormControlLabel
                    className={styles.radioButtonFormControl}
                    key={statusItem.id}
                    control={
                      <Checkbox
                        checked={statusItem.isChecked}
                        onChange={handleStatusChange}
                        name={statusItem.name}
                        className={styles.radioInput}
                        value={statusItem.id}
                      />
                    }
                    label={statusItem.name}
                  />
                )
              )}
            </FormGroup>
            <Box className={styles.changeStatusButtonWrapper}>
              <Button
                onClick={handleStatusChangeUpdate}
                className={styles.updateButton}
              >
                {PatientCheckInConstants.UPDATE}
              </Button>
              <Button
                onClick={handleChooseStatusClose}
                className={styles.cancelButton}
              >
                {PatientCheckInConstants.CANCEL}
              </Button>
            </Box>
          </FormControl>
        </Box>
      </Menu>
    </>
  );
};

export default PatientCheckInModal;
