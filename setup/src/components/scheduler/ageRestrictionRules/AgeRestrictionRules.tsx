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
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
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
  AgeRestrictionRuleEditData,
  AgeRestrictionRulesDTO,
  SchedulerSetupFilterForm,
} from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateAgeRestrictionRule,
  DeleteAgeRestrictionRule,
  GetAgeRestrictionDeatils,
  GetAllAgeRestrictionRules,
  GetCompanyCategory,
  GetStates,
  GetStoreList,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddNewAgeRestrictionRules from "../add-new/ageRegistrationRules/AgeRestrictionRules";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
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

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

type Props = {
  tab: string;
  tabHeader: any;
};

const AgeRestrictionRules: FC<Props> = ({ tab, tabHeader }) => {
  const [
    ageRestrictionSave,
    ageRestrictionUpdate,
    ageRestrictionDelete,
    ageRestrictionActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.AGE_RESTRICTION_RULE,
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
  const [ageRestrictionRules, setAgeRestrictionRules] = useState<
    AgeRestrictionRulesDTO[]
  >([]);
  const [editFormData, setEditFormData] =
    useState<AgeRestrictionRuleEditData | null>(null);

  const [deleteAgeRestrictionRules, setDeleteAgeRestrictionRules] =
    useState(false);
  const [
    selectedDeleteAgeRestrictionRules,
    setSelectedDeleteAgeRestrictionRules,
  ] = useState<AgeRestrictionRulesDTO | null>(null);
  const [selectedAgeRestrictionRules, setSelectedAgeRestrictionRules] =
    useState<AgeRestrictionRulesDTO | null>(null);
  const [
    viewDeactivatedAgeRestrictionRules,
    setViewDeactivatedAgeRestrictionRules,
  ] = useState<boolean>(false);
  const [deactivatedAgeRestrictionRules, setDeactivatedAgeRestrictionRules] =
    useState<boolean>(false);
  const [totalAgeRestrictionRules, setTotalAgeRestrictionRules] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const [storeValueText, setStoreValueText] = useState<string>("");
  const [storeAction, setStoreAction] = useState<SelectOption[]>([]);
  const [companyAction, setCompanyAction] = useState<SelectOption[]>([]);
  const [stateAction, setStateAction] = useState<SelectOption[]>([]);
  const [selectedStoreActionValue, setSelectedStoreActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedCompanyActionValue, setSelectedCompanyActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedStateActionValue, setSelectedStateActionValue] = useState<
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

  const handleViewDeactivatedAgeRestrictionRule = () => {
    setViewDeactivatedAgeRestrictionRules(!viewDeactivatedAgeRestrictionRules);
  };

  const getAgeRestrictionRulesTableData = (
    customFilterData?: SchedulerSetupFilterForm
  ) => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    const storeIds = customFilterData?.storeActionValue
      ? customFilterData?.storeActionValue.length > 1
        ? customFilterData?.storeActionValue.join(",")
        : `${customFilterData?.storeActionValue[0]}`
      : undefined;
    const companyCategoryIds = customFilterData?.companyActionValue
      ? customFilterData?.companyActionValue.length > 1
        ? customFilterData?.companyActionValue.join(",")
        : `${customFilterData?.companyActionValue[0]}`
      : undefined;
    const stateIds = customFilterData?.stateActionValue
      ? customFilterData?.stateActionValue.length > 1
        ? customFilterData?.stateActionValue.join(",")
        : `${customFilterData?.stateActionValue[0]}`
      : undefined;

    GetAllAgeRestrictionRules(
      viewDeactivatedAgeRestrictionRules,
      filters || "",
      params,
      storeIds,
      companyCategoryIds,
      stateIds
    )
      .then((res) => {
        const data = res?.data?.Result;
        setAgeRestrictionRules(data?.Results);
        setTotalAgeRestrictionRules(Number(data?.RowCount));
        setDeactivatedAgeRestrictionRules(viewDeactivatedAgeRestrictionRules);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedAgeRestrictionRules(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getAgeRestrictionRulesTableData(customFilterData);
  }, [page, rowsPerPage, order, orderBy, filters, customFilterData]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getAgeRestrictionRulesTableData(customFilterData);
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedAgeRestrictionRules]);

  const handleDelete = (data: AgeRestrictionRulesDTO) => {
    DeleteAgeRestrictionRule(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getAgeRestrictionRulesTableData(customFilterData);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedAgeRestrictionRules = (data: AgeRestrictionRulesDTO) => {
    ActivateAgeRestrictionRule(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedAgeRestrictionRules(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditAgeRestrictionRulesModal = (
    ageRestrictionRules: AgeRestrictionRulesDTO
  ) => {
    GetAgeRestrictionDeatils(ageRestrictionRules.Id)
      .then((resp) => {
        const data: AgeRestrictionRuleEditData = resp?.data.Result;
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
      (ageRestrictionDelete || ageRestrictionUpdate) &&
      !deactivatedAgeRestrictionRules
    ) {
      return true;
    } else if (deactivatedAgeRestrictionRules && ageRestrictionActivate) {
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

  const getAllFormData = () => {
    Promise.all([GetCompanyCategory(), GetStates("usa")])
      .then((resp) => {
        setCompanyAction(resp[0].data.Result);
        setStateAction(resp[1].data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getAllFormData();
  }, []);

  const customFilterForm = useForm<SchedulerSetupFilterForm>({
    mode: "all",
    defaultValues: {
      companyActionValue: [],
      storeActionValue: [],
      stateActionValue: [],
    },
    reValidateMode: "onChange",
  });

  const handleClear = () => {
    if (customFilterData) {
      setCustomFilterData(undefined);
    } else {
      getAgeRestrictionRulesTableData(customFilterData);
    }
    setPage(0);
    setOrderBy("Id");
    setRowsPerPage(10);
    customFilterForm.reset();
    setSelectedCompanyActionValue([]);
    setSelectedStoreActionValue([]);
    setSelectedStateActionValue([]);
  };

  const handleClearCustomFilter = () => {
    const { storeActionValue, companyActionValue, stateActionValue } =
      customFilterForm.getValues() as SchedulerSetupFilterForm;
    if (
      storeActionValue.length ||
      companyActionValue.length ||
      stateActionValue?.length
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
    getAgeRestrictionRulesTableData(customFilterData);
  };

  useEffect(() => {
    if (
      !selectedCompanyActionValue?.length &&
      !selectedStoreActionValue?.length &&
      !selectedStateActionValue?.length
    ) {
      setPage(0);
      setOrderBy("Id");
      setRowsPerPage(10);
      customFilterForm.reset();
      setCustomFilterData(undefined);
    }
  }, [
    selectedStateActionValue,
    selectedStoreActionValue,
    selectedCompanyActionValue,
  ]);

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
            {ageRestrictionActivate && (
              <FormControlLabel
                className={style.viewDeactivatedTypesCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedTypesCheckBox}
                    data-testid="view-deactivated-record-checkbox"
                    checked={viewDeactivatedAgeRestrictionRules}
                    value={viewDeactivatedAgeRestrictionRules}
                    onChange={handleViewDeactivatedAgeRestrictionRule}
                  />
                }
                label={
                  <span className={style.viewDeactivatedTypesCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {ageRestrictionSave && (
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
            companyAction={companyAction}
            selectedCompany={selectedCompanyActionValue}
            setSelectedCompany={setSelectedCompanyActionValue}
            storeAction={storeAction}
            selectedStore={selectedStoreActionValue}
            setSelectedStore={setSelectedStoreActionValue}
            setStoreTextValue={setStoreValueText}
            storeTextValue={storeValueText}
            //for state filter
            stateFilterUsed={true}
            stateAction={stateAction}
            selectedState={selectedStateActionValue}
            setSelectedState={setSelectedStateActionValue}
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
                                    deactivatedAgeRestrictionRules
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedAgeRestrictionRules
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
                  {ageRestrictionRules.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.StoreExamRoomType}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.AppointmentTypes}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.MinimumAge}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.MaximumAge}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Stores}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.States}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.CompanyCategories}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.DisplayNote}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedAgeRestrictionRules ? (
                              <div
                                className="actionIconWrapper"
                                style={{ alignItems: "center" }}
                              >
                                {ageRestrictionUpdate && (
                                  <Tooltip title="Edit" arrow>
                                    <IconButton
                                      onClick={(e) =>
                                        openEditAgeRestrictionRulesModal(row)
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
                                {ageRestrictionDelete && (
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
                                          setDeleteAgeRestrictionRules(true);
                                          setSelectedAgeRestrictionRules(row);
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
                                          selectedDeleteAgeRestrictionRules?.Id ===
                                          row.Id
                                        }
                                        onChange={(event) =>
                                          setSelectedDeleteAgeRestrictionRules(
                                            row
                                          )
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
                  {ageRestrictionRules.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && ageRestrictionRules.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalAgeRestrictionRules}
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
                <AddNewAgeRestrictionRules
                  setModalOpen={setModalOpen}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      handleReload();
                    }
                  }}
                  editFormData={editFormData}
                  editmode={editFormData ? true : false}
                />
              }
              cstmStyle={"ageRestrictionRulesModal"}
            />
            {deleteAgeRestrictionRules && (
              <ConfirmationModal
                content={MESSAGES.DELETE_AGE_RESTRICTION_RULES}
                open={deleteAgeRestrictionRules}
                handleClose={() => {
                  setDeleteAgeRestrictionRules(false);
                  setSelectedAgeRestrictionRules(null);
                }}
                performAction={() => {
                  handleDelete(selectedAgeRestrictionRules!);
                  setDeleteAgeRestrictionRules(false);
                  setSelectedAgeRestrictionRules(null);
                }}
                Id={
                  selectedAgeRestrictionRules!.Id &&
                  (selectedAgeRestrictionRules!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteAgeRestrictionRules && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_AGE_RESTRICTION_RULES}
                open={selectedDeleteAgeRestrictionRules ? true : false}
                handleClose={() => {
                  setSelectedDeleteAgeRestrictionRules(null);
                }}
                performAction={() => {
                  activateDeletedAgeRestrictionRules(
                    selectedDeleteAgeRestrictionRules!
                  );
                  setSelectedDeleteAgeRestrictionRules(null);
                }}
                Id={
                  selectedDeleteAgeRestrictionRules!.Id &&
                  (selectedDeleteAgeRestrictionRules!.Id as number)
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

export default AgeRestrictionRules;
