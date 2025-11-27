import Image from "next/image";
import dynamic from "next/dynamic";
import React, {
  FunctionComponent,
  useState,
  useEffect,
  FC,
} from "react";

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

import style from "../SchedulerNotes.module.scss";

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
  SchedulerNotesDTO,
  SchedulerNotesUpdateData,
  SchedulerSetupFilterForm,
} from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateSchedulerNotes,
  DeleteSchedulerNote,
  GetAllSchedulerNotes,
  GetBrand,
  GetCompanyCategory,
  GetDistrict,
  GetSchedulerNotesDetails,
  GetStates,
  GetStoreList,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import AddSchedulerNotes from "../../add-new/schedulerStore/SchedulerNotes";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import dayjs from "dayjs";
import { FormProvider, useForm } from "react-hook-form";
import MultiSelectFilterStoreCompany from "../../common/MultiSelectFilterStoreCompany/MultiSelectFilterStoreCompany";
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

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

type Props = {
  tab: string;
  tabHeader: any;
  permission: {
    schedulerNotesSave: boolean;
    schedulerNotesUpdate: boolean;
    schedulerNotesActivate: boolean;
    schedulerNotesDelete: boolean;
  };
};

const SchedulerNotesTable: FC<Props> = ({ tab, tabHeader, permission }) => {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [schedulerNotes, setSchedulerNotes] = useState<SchedulerNotesDTO[]>([]);
  const [editFormData, setEditFormData] =
    useState<SchedulerNotesUpdateData | null>(null);
  const [deleteSchedulerNote, setDeleteSchedulerNote] = useState(false);
  const [selectedDeleteSchedulerNote, setSelectedDeleteSchedulerNote] =
    useState<SchedulerNotesDTO | null>(null);
  const [selectedSchedulerNote, setSelectedSchedulerNote] =
    useState<SchedulerNotesDTO | null>(null);
  const [viewDeactivatedSchedulerNote, setViewDeactivatedSchedulerNote] =
    useState<boolean>(false);
  const [deactivatedSchedulerNote, setDeactivatedSchedulerNote] =
    useState<boolean>(false);
  const [totalSchedulerNotesCount, setTotalSchedulerNotesCount] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const [storeValueText, setStoreValueText] = useState<string>("");
  const [storeAction, setStoreAction] = useState<SelectOption[]>([]);
  const [companyAction, setCompanyAction] = useState<SelectOption[]>([]);
  const [brandAction, setBrandAction] = useState<SelectOption[]>([]);
  const [stateAction, setStateAction] = useState<SelectOption[]>([]);
  const [districtAction, setDistrictAction] = useState<SelectOption[]>([]);
  const [selectedStoreActionValue, setSelectedStoreActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedCompanyActionValue, setSelectedCompanyActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedStateActionValue, setSelectedStateActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedBrandActionValue, setSelectedBrandActionValue] = useState<
    SelectOption[]
  >([]);
  const [selectedDistrictActionValue, setSelectedDistrictActionValue] =
    useState<SelectOption[]>([]);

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

  const handleViewDeactivatedSchedulerNotes = () => {
    setViewDeactivatedSchedulerNote(!viewDeactivatedSchedulerNote);
  };

  const getSchedulerNotesTableData = (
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
    const districtIds = customFilterData?.districtActionValue
      ? customFilterData?.districtActionValue.length > 1
        ? customFilterData?.districtActionValue.join(",")
        : `${customFilterData?.districtActionValue[0]}`
      : undefined;
    const brandIds = customFilterData?.brandActionValue
      ? customFilterData?.brandActionValue.length > 1
        ? customFilterData?.brandActionValue.join(",")
        : `${customFilterData?.brandActionValue[0]}`
      : undefined;

    GetAllSchedulerNotes(
      viewDeactivatedSchedulerNote,
      filters || "",
      params,
      storeIds,
      companyCategoryIds,
      districtIds,
      brandIds,
      stateIds
    )
      .then((res) => {
        const data = res?.data?.Result;
        setSchedulerNotes(data?.Results);
        setTotalSchedulerNotesCount(Number(data?.RowCount));
        setDeactivatedSchedulerNote(viewDeactivatedSchedulerNote);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedSchedulerNote(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getSchedulerNotesTableData(customFilterData);
  }, [page, rowsPerPage, order, orderBy, filters, customFilterData]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getSchedulerNotesTableData(customFilterData);
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedSchedulerNote]);

  const handleDelete = (data: SchedulerNotesDTO) => {
    DeleteSchedulerNote(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getSchedulerNotesTableData(customFilterData);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedSchedulerNotes = (data: SchedulerNotesDTO) => {
    ActivateSchedulerNotes(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedSchedulerNote(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditSchedulerNotesModal = (schedulerNotes: SchedulerNotesDTO) => {
    GetSchedulerNotesDetails(schedulerNotes.Id)
      .then((resp) => {
        const data = resp?.data;
        const schedulerNotesDetails: SchedulerNotesUpdateData = data.Result;
        setModalOpen(true);
        setEditFormData(schedulerNotesDetails);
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
      (permission.schedulerNotesDelete || permission.schedulerNotesUpdate) &&
      !deactivatedSchedulerNote
    ) {
      return true;
    } else if (deactivatedSchedulerNote && permission.schedulerNotesActivate) {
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
    Promise.all([
      GetDistrict(),
      GetBrand(),
      GetCompanyCategory(),
      GetStates("usa"),
    ])
      .then((resp) => {
        setDistrictAction(resp[0].data.Result);
        setBrandAction(resp[1].data.Result);
        setCompanyAction(resp[2].data.Result);
        setStateAction(resp[3].data.Result);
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
      brandActionValue: [],
      districtActionValue: [],
      stateActionValue: [],
    },
    reValidateMode: "onChange",
  });

  const handleClear = () => {
    if (customFilterData) {
      setCustomFilterData(undefined);
    } else {
      getSchedulerNotesTableData(customFilterData);
    }
    setPage(0);
    setOrderBy("Id");
    setRowsPerPage(10);
    customFilterForm.reset();
    setSelectedCompanyActionValue([]);
    setSelectedStoreActionValue([]);
    setSelectedBrandActionValue([]);
    setSelectedStateActionValue([]);
    setSelectedDistrictActionValue([]);
  };

  const handleClearCustomFilter = () => {
    const {
      storeActionValue,
      companyActionValue,
      brandActionValue,
      stateActionValue,
      districtActionValue,
    } = customFilterForm.getValues() as SchedulerSetupFilterForm;
    if (
      storeActionValue.length ||
      companyActionValue.length ||
      brandActionValue?.length ||
      stateActionValue?.length ||
      districtActionValue?.length
    ) {
      handleClear();
    } else {
      showSnackBar(
        ERROR_MESSAGE.FILTER_ERROR,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    if (
      !selectedBrandActionValue?.length &&
      !selectedCompanyActionValue?.length &&
      !selectedStoreActionValue?.length &&
      !selectedDistrictActionValue?.length &&
      !selectedStateActionValue?.length
    ) {
      setPage(0);
      setOrderBy("Id");
      setRowsPerPage(10);
      customFilterForm.reset();
      setCustomFilterData(undefined);
    }
  }, [
    selectedBrandActionValue,
    selectedStateActionValue,
    selectedStoreActionValue,
    selectedDistrictActionValue,
    selectedCompanyActionValue,
  ]);

  const handleReload = () => {
    getSchedulerNotesTableData(customFilterData);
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
            {permission.schedulerNotesActivate && (
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    className={style.checkBox}
                    //data-testid="view-deactivated-users-checkbox"
                    checked={viewDeactivatedSchedulerNote}
                    value={viewDeactivatedSchedulerNote}
                    onChange={handleViewDeactivatedSchedulerNotes}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {permission.schedulerNotesSave && (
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
            //for brand filter
            brandFilterUsed={true}
            brandAction={brandAction}
            selectedBrand={selectedBrandActionValue}
            setSelectedBrand={setSelectedBrandActionValue}
            //for state filter
            stateFilterUsed={true}
            stateAction={stateAction}
            selectedState={selectedStateActionValue}
            setSelectedState={setSelectedStateActionValue}
            //for district filter
            districtFilterUsed={true}
            districtAction={districtAction}
            selectedDistrict={selectedDistrictActionValue}
            setSelectedDistrict={setSelectedDistrictActionValue}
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
                                    deactivatedSchedulerNote
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedSchedulerNote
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
                  {schedulerNotes.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.SchedulerStoreNoteCategory}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Note}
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
                          {row.CompanyCategories}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.StoreBrands}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.States}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Districts}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Stores}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedSchedulerNote ? (
                              <div
                                className="actionIconWrapper"
                                style={{ alignItems: "center" }}
                              >
                                {permission.schedulerNotesUpdate && (
                                  <Tooltip title="Edit" arrow>
                                    <IconButton
                                      onClick={(e) =>
                                        openEditSchedulerNotesModal(row)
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
                                {permission.schedulerNotesDelete && (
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
                                          setDeleteSchedulerNote(true);
                                          setSelectedSchedulerNote(row);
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
                                          selectedDeleteSchedulerNote?.Id ===
                                          row.Id
                                        }
                                        onChange={(event) =>
                                          setSelectedDeleteSchedulerNote(row)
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
                  {schedulerNotes.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && schedulerNotes.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalSchedulerNotesCount}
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
                <AddSchedulerNotes
                  setModalOpen={setModalOpen}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      handleReload();
                    }
                  }}
                  schedulerStatusDetails={editFormData!}
                  editmode={editFormData ? true : false}
                />
              }
              cstmStyle={"schedulerNotes"}
            />

            {deleteSchedulerNote && (
              <ConfirmationModal
                content={MESSAGES.DELETE_SCHEDULER_NOTES}
                open={deleteSchedulerNote}
                handleClose={() => {
                  setDeleteSchedulerNote(false);
                  setSelectedSchedulerNote(null);
                }}
                performAction={() => {
                  handleDelete(selectedSchedulerNote!);
                  setDeleteSchedulerNote(false);
                  setSelectedSchedulerNote(null);
                }}
                Id={
                  selectedSchedulerNote!.Id &&
                  (selectedSchedulerNote!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteSchedulerNote && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_SCHEDULER_NOTES}
                open={selectedDeleteSchedulerNote ? true : false}
                handleClose={() => {
                  setSelectedDeleteSchedulerNote(null);
                }}
                performAction={() => {
                  activateDeletedSchedulerNotes(selectedDeleteSchedulerNote!);
                  setSelectedDeleteSchedulerNote(null);
                }}
                Id={
                  selectedDeleteSchedulerNote!.Id &&
                  (selectedDeleteSchedulerNote!.Id as number)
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

export default SchedulerNotesTable;
