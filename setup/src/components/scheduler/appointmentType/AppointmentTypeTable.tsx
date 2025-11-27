import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";

import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Tooltip,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
  AlertColor,
  FormGroup,
  Switch,
  TableSortLabel,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";

import style from "../SchedulerSetup.module.scss";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AppointmentTypesDTO,
  AppointmentTypesFormDTO,
} from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddAppointmentTypes from "../add-new/appointmentTypes/AppointmentTypes";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateAppointment,
  DeleteAppointmentType,
  GetAllSchedulerAppointmentTypes,
  GetAppointmentDetails,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;
type Props = {
  tab: string;
  tabHeader: any;
};
const AppointmentTypeTable: FC<Props> = ({ tab, tabHeader }) => {
  const [
    appointmentTypeSave,
    appointmentTypeUpdate,
    appointmentTypeDelete,
    appointmentTypeActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.APPOINTMENT_TYPE,
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("asc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("SequenceNumber");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [appointmentTypes, setAppointmentTypes] = useState<
    AppointmentTypesDTO[]
  >([]);
  const [editFormData, setEditFormData] =
    useState<AppointmentTypesFormDTO | null>(null);
  const [deleteAppointmentType, setDeleteAppointmentType] = useState(false);
  const [selectedDeleteAppointmentType, setSelectedDeleteAppointmentType] =
    useState<AppointmentTypesDTO | null>(null);
  const [selectedAppointmentType, setSelectedAppointmentType] =
    useState<AppointmentTypesDTO | null>(null);
  const [viewDeactivatedAppointmentTypes, setViewDeactivatedAppointmentTypes] =
    useState<boolean>(false);
  const [deactivatedAppointmentTypes, setDeactivatedAppointmentTypes] =
    useState<boolean>(false);
  const [totalAppointmentTypesCount, setTotalAppointmentTypesCount] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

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

  const handleViewDeactivatedAppointmentTypes = () => {
    setViewDeactivatedAppointmentTypes(!viewDeactivatedAppointmentTypes);
  };

  const getUserSetupUserTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllSchedulerAppointmentTypes(
      viewDeactivatedAppointmentTypes,
      filters || "",
      params
    )
      .then((res) => {
        const data = res?.data?.Result;
        setAppointmentTypes(data?.Results);
        setTotalAppointmentTypesCount(Number(data?.RowCount));
        setDeactivatedAppointmentTypes(viewDeactivatedAppointmentTypes);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedAppointmentTypes(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getUserSetupUserTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getUserSetupUserTableData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedAppointmentTypes]);

  const handleDelete = (data: AppointmentTypesDTO) => {
    DeleteAppointmentType(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getUserSetupUserTableData();
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedAppointment = (data: AppointmentTypesDTO) => {
    ActivateAppointment(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedAppointmentTypes(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditAppointmentTypeModal = (
    appointmentType: AppointmentTypesDTO
  ) => {
    GetAppointmentDetails(appointmentType.Id)
      .then((resp) => {
        const data = resp?.data;
        const appointmentTypeDetails = data.Result;
        setSelectedAppointmentType(appointmentTypeDetails);
        setEditFormData({
          name: appointmentTypeDetails.Name,
          backgroundColor: appointmentTypeDetails.BackgroundColor,
          isVisibleOnWebScheduler:
            appointmentTypeDetails.IsVisibleOnWebScheduler,
          isNonEyeExamType: appointmentTypeDetails.IsNonEyeExamType,
          isRevenue: appointmentTypeDetails.IsRevenue,
          appointmentTypeStoreExamRoomTypeIds: [],
          sequencenumber: `${appointmentType.SequenceNumber}`,
          examTypeids: appointmentTypeDetails.ExamTypes.map(
            (data: SelectOption) => data.Id
          ),
          webHelpText: appointmentTypeDetails?.WebHelpText,
        });
        setModalOpen(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if (
      (appointmentTypeDelete || appointmentTypeUpdate) &&
      !deactivatedAppointmentTypes
    ) {
      return true;
    } else if (deactivatedAppointmentTypes && appointmentTypeActivate) {
      return true;
    } else {
      return false;
    }
  };
  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <>
      <BackdropLoader openLoader={isLoading} />
      <div>
        <Box className={style.storeHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>
            <Button
              className={`${style.reloadButton} reloadButton`}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  getUserSetupUserTableData();
                }
              }}
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Box>
          <Box className={style.headerRight}>
            {appointmentTypeActivate && (
              <FormControlLabel
                className={style.viewDeactivatedTypesCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedTypesCheckBox}
                    //data-testid="view-deactivated-users-checkbox"
                    checked={viewDeactivatedAppointmentTypes}
                    value={viewDeactivatedAppointmentTypes}
                    onChange={handleViewDeactivatedAppointmentTypes}
                  />
                }
                label={
                  <span className={style.viewDeactivatedTypesCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {appointmentTypeSave && (
              <Button
                className={style.addButton}
                data-testid="add-appointment-type-modal-open-button"
                onClick={() => {
                  setModalOpen(true);
                }}
              >
                ADD NEW
              </Button>
            )}
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header: any, index: number) => {
                      return (
                        <TableCell
                          sx={{ width: header.width }}
                          key={header.id}
                          className="tableHeadContent"
                        >
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                className="tableHeadIcons"
                                data-testid="sort-click"
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header?.id ? order! : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.name === "Action" &&
                                    deactivatedAppointmentTypes
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedAppointmentTypes
                                  ? "Reactivate"
                                  : header.name}
                              </span>
                            )}
                            {header.isFilter ? (
                              <div
                                className="tableHeadIcons"
                                data-testid="filter-click"
                                onClick={(e) =>
                                  methods.handleFilterClick(e, header, index)
                                }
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
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {appointmentTypes.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Name}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={{
                            backgroundColor: row.BackgroundColor || "#ffff",
                          }}
                        >
                          {row.BackgroundColor}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsVisibleOnWebScheduler ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsNonEyeExamType ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          <Box className={style.patientNameField}>
                            {row.StoreExamRoomTypes as string}
                          </Box>
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.SequenceNumber}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedAppointmentTypes ? (
                              <div
                                className="actionIconWrapper"
                                style={{ alignItems: "center" }}
                              >
                                {appointmentTypeUpdate && (
                                  <Tooltip title="Edit" arrow>
                                    <IconButton
                                      onClick={(e) =>
                                        openEditAppointmentTypeModal(row)
                                      }
                                    >
                                      <Image
                                        src={EditIcon}
                                        alt="Edit-icon"
                                        height={20}
                                        width={20}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                )}
                                {appointmentTypeDelete && (
                                  <Tooltip
                                    title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                    arrow
                                  >
                                    <IconButton>
                                      <Image
                                        height={20}
                                        width={20}
                                        src={DeleteIcon}
                                        alt="delete-icon"
                                        onClick={() => {
                                          setDeleteAppointmentType(true);
                                          setSelectedAppointmentType(row);
                                        }}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </div>
                            ) : (
                              <div className={style.switchWrapper}>
                                <FormGroup>
                                  <FormControlLabel
                                    control={
                                      <Switch
                                        className="switchMuiRootStyle"
                                        classes={{
                                          track: "trackColor",
                                          thumb: "thumbColor",
                                        }}
                                        checked={
                                          selectedDeleteAppointmentType?.Id ===
                                          row.Id
                                        }
                                        onChange={(event) =>
                                          setSelectedDeleteAppointmentType(row)
                                        }
                                      />
                                    }
                                    label={null}
                                  />
                                </FormGroup>
                              </div>
                            )}
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                </TableBody>
                {appointmentTypes.length === 0 && isLoading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!isLoading && appointmentTypes.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalAppointmentTypesCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
            {anchorEl ? (
              <TableFilter
                open={filterOpen}
                anchorEl={anchorEl}
                handleClose={methods.handleFilterClose}
                options={filterOptions}
                filterStateValues={activeFilter}
                setFilterStateValues={methods.setFilterStateValue}
                handleFilterClear={methods.handleFilterClear}
                data-testid="table-filter"
              />
            ) : null}
            <PrimaryModal
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
              preventBackdropClick={true}
              modalInner={
                <AddAppointmentTypes
                  setModalOpen={setModalOpen}
                  formData={editFormData!}
                  appointMentDetails={selectedAppointmentType}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    setSelectedAppointmentType(null);
                    if (reload) {
                      getUserSetupUserTableData();
                    }
                  }}
                />
              }
              cstmStyle={"appointmentTypesModal"}
            />
            {deleteAppointmentType && (
              <ConfirmationModal
                content={MESSAGES.DELETE_APPOINTMENT_TYPE}
                open={deleteAppointmentType}
                handleClose={() => {
                  setDeleteAppointmentType(false);
                  setSelectedAppointmentType(null);
                }}
                performAction={() => {
                  handleDelete(selectedAppointmentType!);
                  setDeleteAppointmentType(false);
                  setSelectedAppointmentType(null);
                }}
                Id={
                  selectedAppointmentType!.Id &&
                  (selectedAppointmentType!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteAppointmentType && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_APPOINTMENT_TYPE}
                open={selectedDeleteAppointmentType ? true : false}
                handleClose={() => {
                  setSelectedDeleteAppointmentType(null);
                }}
                performAction={() => {
                  activateDeletedAppointment(selectedDeleteAppointmentType!);
                  setSelectedDeleteAppointmentType(null);
                }}
                Id={
                  selectedDeleteAppointmentType!.Id &&
                  (selectedDeleteAppointmentType!.Id as number)
                }
                btnOneText={"CANCEL"}
                btnTwoText={"YES"}
              />
            )}
          </div>
        </Box>
      </div>
    </>
  );
};

export default AppointmentTypeTable;
