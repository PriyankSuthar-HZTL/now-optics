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
  DoubleBookingRulesDTO,
  DoubleBookingUpdateData,
  SchedulerSetupFilterForm,
} from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateDoubleBookingRule,
  DeleteDoubleBookingRule,
  GetAllDoubleBookingRules,
  GetCompanyCategory,
  GetDoubleBookingRuleDeatils,
  GetStoreList,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import AddDoubleBookingRules from "../add-new/doubleBookingRules/DoubleBookingRules";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { Permission } from "@/constants/setup-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { SelectOption } from "@/types/Store.types";
import { FormProvider, useForm } from "react-hook-form";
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

type Props = { tab: string; tabHeader: any };

const DoubleBookingRulesTable: FC<Props> = ({ tab, tabHeader }) => {
  const [
    doubleBookingSave,
    doubleBookingUpdate,
    doubleBookingDelete,
    doubleBookingActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.DOUBLE_BOOKING_RULE,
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
  const [doubleBookingRules, setDoubleBookingRules] = useState<
    DoubleBookingRulesDTO[]
  >([]);

  const [deleteDoubleBookingRules, setDeleteDoubleBookingRules] =
    useState(false);
  const [
    selectedDeleteDoubleBookingRules,
    setSelectedDeleteDoubleBookingRules,
  ] = useState<DoubleBookingRulesDTO | null>(null);
  const [selectedDoubleBookingRules, setSelectedDoubleBookingRules] =
    useState<DoubleBookingRulesDTO | null>(null);
  const [
    viewDeactivatedDoubleBookingRules,
    setViewDeactivatedDoubleBookingRules,
  ] = useState<boolean>(false);
  const [deactivatedDoubleBookingRules, setDeactivatedDoubleBookingRules] =
    useState<boolean>(false);
  const [totalDoubleBookingRules, setTotalDoubleBookingRules] =
    useState<number>(0);
  const [editFormData, setEditFormData] =
    useState<DoubleBookingUpdateData | null>(null);

  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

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

  const handleViewDeactivatedDoubleBookingRule = () => {
    setViewDeactivatedDoubleBookingRules(!viewDeactivatedDoubleBookingRules);
  };

  const getDoubleBookingRulesTableData = (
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
    GetAllDoubleBookingRules(
      viewDeactivatedDoubleBookingRules,
      filters || "",
      params,
      storeData,
      companyData
    )
      .then((res) => {
        const data = res?.data?.Result;
        setDoubleBookingRules(data?.Results);
        setTotalDoubleBookingRules(Number(data?.RowCount));
        setDeactivatedDoubleBookingRules(viewDeactivatedDoubleBookingRules);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedDoubleBookingRules(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getDoubleBookingRulesTableData(customFilterData);
  }, [page, rowsPerPage, order, orderBy, filters, customFilterData]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getDoubleBookingRulesTableData(customFilterData);
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedDoubleBookingRules]);

  const handleDelete = (data: DoubleBookingRulesDTO) => {
    DeleteDoubleBookingRule(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getDoubleBookingRulesTableData(customFilterData);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedDoubleBookingRules = (data: DoubleBookingRulesDTO) => {
    ActivateDoubleBookingRule(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedDoubleBookingRules(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditDoubleBookingRulesModal = (
    doubleBookingRules: DoubleBookingRulesDTO
  ) => {
    GetDoubleBookingRuleDeatils(doubleBookingRules.Id)
      .then((resp) => {
        const data: DoubleBookingUpdateData = resp?.data.Result;
        setModalOpen(true);
        setEditFormData(data);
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
      (doubleBookingDelete || doubleBookingUpdate) &&
      !deactivatedDoubleBookingRules
    ) {
      return true;
    } else if (deactivatedDoubleBookingRules && doubleBookingActivate) {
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
      .catch((error) => {
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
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
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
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
      getDoubleBookingRulesTableData(customFilterData);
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
    getDoubleBookingRulesTableData(customFilterData);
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
          {doubleBookingActivate && (
            <FormControlLabel
              className={style.viewDeactivatedTypesCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedTypesCheckBox}
                  //data-testid="view-deactivated-users-checkbox"
                  checked={viewDeactivatedDoubleBookingRules}
                  value={viewDeactivatedDoubleBookingRules}
                  onChange={handleViewDeactivatedDoubleBookingRule}
                />
              }
              label={
                <span className={style.viewDeactivatedTypesCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {doubleBookingSave && (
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
                                  deactivatedDoubleBookingRules
                                    ? "Reactivate"
                                    : header.name}
                                </span>
                              </TableSortLabel>
                            </div>
                          ) : (
                            <span className="tableHeadText">
                              {header.name === "Action" &&
                              deactivatedDoubleBookingRules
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
                {doubleBookingRules.map((row, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell className="tableRowContent">
                        {row.SchedulerType}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.DoubleBookingAllowed}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.ShouldStopNotAlert ? "Stop" : "Alert"}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.SameDayRuleTimeInMinutes}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.FromDate &&
                          dayjs(new Date(row.FromDate)).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.ToDate &&
                          dayjs(new Date(row.ToDate)).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.StartTime && `${row.StartTime} Hrs`}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.EndTime && `${row.EndTime} Hrs`}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.StopOrAlertMessage}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.StoreExamRoomType}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.Stores}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.CompanyCategories}
                      </TableCell>
                      {showActionColumn() && (
                        <TableCell className="tableRowContent">
                          {!deactivatedDoubleBookingRules ? (
                            <div
                              className="actionIconWrapper"
                              style={{ alignItems: "center" }}
                            >
                              {doubleBookingUpdate && (
                                <Tooltip title="Edit" arrow>
                                  <IconButton
                                    onClick={(e) =>
                                      openEditDoubleBookingRulesModal(row)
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
                              {doubleBookingDelete && (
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
                                        setDeleteDoubleBookingRules(true);
                                        setSelectedDoubleBookingRules(row);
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
                                        selectedDeleteDoubleBookingRules?.Id ===
                                        row.Id
                                      }
                                      onChange={(event) =>
                                        setSelectedDeleteDoubleBookingRules(row)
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
                {doubleBookingRules.length === 0 && isLoading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!isLoading && doubleBookingRules.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
          <CustomTablePagination
            dataCount={totalDoubleBookingRules}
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
              <AddDoubleBookingRules
                setModalOpen={setModalOpen}
                editFormData={editFormData}
                handleCloseModal={(reload) => {
                  setModalOpen(false);
                  setEditFormData(null);
                  if (reload) {
                    handleReload();
                  }
                }}
                editmode={editFormData ? true : false}
              />
            }
            cstmStyle={"doubleBookingRulesModal"}
          />
          {deleteDoubleBookingRules && (
            <ConfirmationModal
              content={MESSAGES.DELETE_DOUBLE_BOOKING_RULES}
              open={deleteDoubleBookingRules}
              handleClose={() => {
                setDeleteDoubleBookingRules(false);
                setSelectedDoubleBookingRules(null);
              }}
              performAction={() => {
                handleDelete(selectedDoubleBookingRules!);
                setDeleteDoubleBookingRules(false);
                setSelectedDoubleBookingRules(null);
              }}
              Id={
                selectedDoubleBookingRules!.Id &&
                (selectedDoubleBookingRules!.Id as number)
              }
              btnOneText="CANCEL"
              btnTwoText="DELETE"
            />
          )}
          {selectedDeleteDoubleBookingRules && (
            <ConfirmationModal
              content={MESSAGES.ARCHIVE_DOUBLE_BOOKING_RULES}
              open={selectedDeleteDoubleBookingRules ? true : false}
              handleClose={() => {
                setSelectedDeleteDoubleBookingRules(null);
              }}
              performAction={() => {
                activateDeletedDoubleBookingRules(
                  selectedDeleteDoubleBookingRules!
                );
                setSelectedDeleteDoubleBookingRules(null);
              }}
              Id={
                selectedDeleteDoubleBookingRules!.Id &&
                (selectedDeleteDoubleBookingRules!.Id as number)
              }
              btnOneText={"CANCEL"}
              btnTwoText={"YES"}
            />
          )}
        </div>
      </Box>
    </div>
  );
};

export default DoubleBookingRulesTable;
