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
import dayjs from "dayjs";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";

import style from "../SchedulerSetup.module.scss";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  NonWorkingHourDTO,
  NonWorkingHourUpdateData,
  SchedulerSetupFilterForm,
} from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateNonWorkingHours,
  DeleteNonWorkingHour,
  GetAllNonWorkingHours,
  GetCompanyCategory,
  GetNonWorkingHourById,
  GetStoreList,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import AddNewNonWorkingHour from "../add-new/addNewNonWorkingHour/AddNewNonWorkingHour";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { FormProvider, useForm } from "react-hook-form";
import { SelectOption } from "@/types/Store.types";
import MultiSelectFilterStoreCompany from "../common/MultiSelectFilterStoreCompany/MultiSelectFilterStoreCompany";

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

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const NonWorkingHourTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [
    nonWorkingHourSave,
    nonWorkingHourUpdate,
    nonWorkingHourDelete,
    nonWorkingHourActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.NON_WORKING_HOUR,
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [nonWorkingHours, setNonWorkingHours] = useState<NonWorkingHourDTO[]>(
    []
  );
  const [deleteNonWorkingHours, setDeleteNonWorkingHours] = useState(false);
  const [selectedDeleteNonWorkingHours, setSelectedDeleteNonWorkingHours] =
    useState<NonWorkingHourDTO | null>(null);
  const [selectedNonWorkingHour, setSelectedNonWorkingHour] =
    useState<NonWorkingHourDTO | null>(null);
  const [viewDeactivatedNonWorkingHour, setViewDeactivatedNonWorkingHours] =
    useState<boolean>(false);
  const [deactivatedNonWorkingHours, setDeactivatedNonWorkingHours] =
    useState<boolean>(false);
  const [totalNonWorkingHours, setTotalNonWorkingHours] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [editFormData, setEditFormData] =
    useState<NonWorkingHourUpdateData | null>(null);
  //custom filters states
  const [storeValueText, setStoreValueText] = useState<string>("");
  const [storeAction, setStoreAction] = useState<SelectOption[]>([]);
  const [companyAction, setCompanyAction] = useState<SelectOption[]>([]);
  const [selectedStoreActionValue, setSelectedStoreActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedCompanyActionValue, setSelectedCompanyActionValue] = useState<
    SelectOption[]
  >([]);
  const [customFilterData, setCustomFilterData] = useState<
    SchedulerSetupFilterForm | undefined
  >(undefined);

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

  const handleViewDeactivatedNonWorkingHours = () => {
    setViewDeactivatedNonWorkingHours(!viewDeactivatedNonWorkingHour);
  };

  const getNonWorkingHoursTableData = (
    customFilterData?: SchedulerSetupFilterForm
  ) => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const storeData = customFilterData?.storeActionValue
      ? customFilterData?.storeActionValue.length > 1
        ? customFilterData?.storeActionValue.join(",")
        : `${customFilterData?.storeActionValue[0]}`
      : "";
    const companyData = customFilterData?.companyActionValue
      ? customFilterData?.companyActionValue.length > 1
        ? customFilterData?.companyActionValue.join(",")
        : `${customFilterData?.companyActionValue[0]}`
      : "";
    GetAllNonWorkingHours(
      viewDeactivatedNonWorkingHour,
      filters || "",
      params,
      storeData,
      companyData
    )
      .then((res) => {
        const data = res?.data?.Result;
        setNonWorkingHours(data?.Results);
        setTotalNonWorkingHours(Number(data?.RowCount));
        setDeactivatedNonWorkingHours(viewDeactivatedNonWorkingHour);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedNonWorkingHours(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getNonWorkingHoursTableData(customFilterData);
  }, [page, rowsPerPage, order, orderBy, filters, customFilterData]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getNonWorkingHoursTableData(customFilterData);
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedNonWorkingHour]);

  const handleDelete = (data: NonWorkingHourDTO) => {
    DeleteNonWorkingHour(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getNonWorkingHoursTableData(customFilterData);
      })
      .catch((error: any) => {
        const message = error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedNonWorkingHours = (data: NonWorkingHourDTO) => {
    ActivateNonWorkingHours(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedNonWorkingHours(false);
      })
      .catch((error: any) => {
        const message = error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditNonWorkingHourModal = (
    nonWorkingHourRules: NonWorkingHourDTO
  ) => {
    GetNonWorkingHourById(nonWorkingHourRules.Id)
      .then((res) => {
        const data: NonWorkingHourUpdateData = res?.data.Result;
        setModalOpen(true);
        setEditFormData(data);
      })
      .catch((error) => {
        const message = error?.response
          ? error?.response?.data?.Error?.Message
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
      (nonWorkingHourDelete || nonWorkingHourUpdate) &&
      !deactivatedNonWorkingHours
    ) {
      return true;
    } else if (deactivatedNonWorkingHours && nonWorkingHourActivate) {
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

  // get store list & company drop down
  const getStoreAction = () => {
    GetStoreList(storeValueText)
      .then((resp) => {
        setStoreAction(resp.data.Result);
      })
      .catch((error: any) => {
        const message = error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (storeValueText && storeValueText.length >= 3) {
        getStoreAction();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [storeValueText]);

  useEffect(() => {
    GetCompanyCategory()
      .then((resp) => setCompanyAction(resp?.data?.Result))
      .catch((error) => {
        const message = error?.response
          ? error.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  const customFilterForm = useForm<SchedulerSetupFilterForm>({
    mode: "all",
    defaultValues: {
      companyActionValue: [],
      storeActionValue: [],
    },
    reValidateMode: "onChange",
  });

  const handleClear = () => {
    if (customFilterData) {
      setCustomFilterData(undefined);
    } else {
      getNonWorkingHoursTableData(customFilterData);
    }
    setPage(0);
    setOrderBy("Id");
    setRowsPerPage(10);
    customFilterForm.reset();
    setSelectedCompanyActionValue([]);
    setSelectedStoreActionValue([]);
  };

  const handleClearCustomFilter = () => {
    const formData = customFilterForm.getValues() as SchedulerSetupFilterForm;
    if (
      formData.storeActionValue.length ||
      formData.companyActionValue.length
    ) {
      handleClear();
    } else {
      showSnackBar(
        ERROR_MESSAGE.FILTER_ERROR,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleReload = () => {
    getNonWorkingHoursTableData(customFilterData);
  };

  useEffect(() => {
    if (
      !selectedCompanyActionValue?.length &&
      !selectedStoreActionValue?.length
    ) {
      setPage(0);
      setOrderBy("Id");
      setRowsPerPage(10);
      customFilterForm.reset();
      setCustomFilterData(undefined);
    }
  }, [selectedStoreActionValue, selectedCompanyActionValue]);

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
                  handleReload();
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
            {nonWorkingHourActivate && (
              <FormControlLabel
                className={style.viewDeactivatedTypesCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedTypesCheckBox}
                    checked={viewDeactivatedNonWorkingHour}
                    value={viewDeactivatedNonWorkingHour}
                    onChange={handleViewDeactivatedNonWorkingHours}
                  />
                }
                label={
                  <span className={style.viewDeactivatedTypesCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {nonWorkingHourSave && (
              <Button
                className={style.addButton}
                onClick={() => {
                  setModalOpen(true);
                }}
              >
                ADD NEW
              </Button>
            )}
          </Box>
        </Box>
        <FormProvider {...customFilterForm}>
          <MultiSelectFilterStoreCompany
            selectedCompany={selectedCompanyActionValue}
            setSelectedCompany={setSelectedCompanyActionValue}
            selectedStore={selectedStoreActionValue}
            setSelectedStore={setSelectedStoreActionValue}
            companyAction={companyAction}
            setStoreTextValue={setStoreValueText}
            storeAction={storeAction}
            storeTextValue={storeValueText}
            handleSearch={(searchData) => {
              setPage(0);
              setOrder("desc");
              setOrderBy("");
              setCustomFilterData(searchData);
            }}
            handleClear={handleClearCustomFilter}
          />
        </FormProvider>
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
                                    deactivatedNonWorkingHours
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedNonWorkingHours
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
                  {nonWorkingHours.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row?.Name}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.StartDate &&
                            dayjs(new Date(row.StartDate)).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.EndDate &&
                            dayjs(new Date(row.EndDate)).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.StartTime &&
                            `${dayjs("1/1/1 " + row.StartTime).format(
                              "hh:mm a"
                            )}`}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.EndTime &&
                            `${dayjs("1/1/1 " + row.EndTime).format(
                              "hh:mm a"
                            )}`}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.IsFullDay ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.Company ? row.Company.join(", ") : ""}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Store ? row.Store.join(", ") : ""}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.LaneType ? row.LaneType.join(", ") : ""}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.NoOfLanesClosed}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedNonWorkingHours ? (
                              <div
                                className="actionIconWrapper"
                                style={{ alignItems: "center" }}
                              >
                                {nonWorkingHourUpdate && (
                                  <Tooltip title="Edit" arrow>
                                    <IconButton
                                      onClick={(e) =>
                                        openEditNonWorkingHourModal(row)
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
                                {nonWorkingHourDelete && (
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
                                          setDeleteNonWorkingHours(true);
                                          setSelectedNonWorkingHour(row);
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
                                          selectedDeleteNonWorkingHours?.Id ===
                                          row.Id
                                        }
                                        onChange={(event) =>
                                          setSelectedDeleteNonWorkingHours(row)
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
                  {nonWorkingHours.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && nonWorkingHours.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalNonWorkingHours}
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
            {
              <PrimaryModal
                modalOpen={modalOpen}
                setModalOpen={setModalOpen}
                preventBackdropClick={true}
                modalInner={
                  <AddNewNonWorkingHour
                    setModalOpen={setModalOpen}
                    editFormData={editFormData}
                    handleCloseModal={(reload) => {
                      setModalOpen(false);
                      setEditFormData(null);
                      if (reload) {
                        handleReload();
                      }
                    }}
                    editMode={editFormData ? true : false}
                  />
                }
                cstmStyle={"doubleBookingRulesModal"}
              />
            }
            {deleteNonWorkingHours && (
              <ConfirmationModal
                content={MESSAGES.DELETE_NON_WORKING_HOURS}
                open={deleteNonWorkingHours}
                handleClose={() => {
                  setDeleteNonWorkingHours(false);
                  setSelectedNonWorkingHour(null);
                }}
                performAction={() => {
                  handleDelete(selectedNonWorkingHour!);
                  setDeleteNonWorkingHours(false);
                  setSelectedNonWorkingHour(null);
                }}
                Id={
                  selectedNonWorkingHour!.Id &&
                  (selectedNonWorkingHour!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteNonWorkingHours && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_NON_WORKING_HOURS}
                open={selectedDeleteNonWorkingHours ? true : false}
                handleClose={() => {
                  setSelectedDeleteNonWorkingHours(null);
                }}
                performAction={() => {
                  activateDeletedNonWorkingHours(
                    selectedDeleteNonWorkingHours!
                  );
                  setSelectedDeleteNonWorkingHours(null);
                }}
                Id={
                  selectedDeleteNonWorkingHours!.Id &&
                  (selectedDeleteNonWorkingHours!.Id as number)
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

export default NonWorkingHourTable;
