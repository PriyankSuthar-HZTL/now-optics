import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputLabel,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./PaymentLimit.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "@root/assets/Images/icons/editIcon.svg";
import deleteIcon from "@root/assets/Images/icons/delete.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  ActivatePaymentLimit,
  GetCompanyCategoriesDropdown,
  deletePaymentLimitById,
  getAllPaymentLimitDataWithGrid,
} from "@/service/orderSetup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { SortOrder } from "@/types/BaseInput.types";
import { PaymentLimitTableDataResultDTO } from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import AddPaymentLimit from "./AddPaymentLimit/AddPaymentLimit";
import { Controller, useForm } from "react-hook-form";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { SelectOption } from "@/types/Store.types";
import { GetStoreDropdown } from "@root/host/src/service/common.service";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { formattedCommaSeparatedString } from "@root/host/src/utils/common.utils";

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const PaymentLimit: FC<Props> = ({ tab, tabHeader }) => {
  const [
    paymentLimitSave,
    paymentLimitUpdate,
    paymentLimitDelete,
    paymentLimitActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.PAYMENT_LIMIT,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const [paymentLimitData, setPaymentLimitData] = useState<
    PaymentLimitTableDataResultDTO[]
  >([]);
  const [paymentLimitRowCount, setPaymentLimitRowCount] = useState<number>(0);
  const [deletePaymentLimitModal, setDeletePaymentLimitModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Name");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedPaymentLimitId, setSelectedPaymentLimitId] =
    useState<number>(0);
  const [viewDeactivatedPaymentLimit, setViewDeactivatedPaymentLimit] =
    useState<boolean>(false);
  const [selectedDeactivatedPaymentLimit, setSelectedDeactivatedPaymentLimit] =
    useState<PaymentLimitTableDataResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const [selectedCompanyCategory, setSelectedCompanyCategory] = useState([]);
  const [companyCategorySelectOptions, setCompanyCategorySelectOptions] =
    useState<SelectOption[]>([]);
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const [storesData, setStores] = useState<SelectOption[]>([]);
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleReload = () => {
    getPaymentLimitsTableData();
  };

  const handleSort = (fieldKey: keyof PaymentLimitTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getPaymentLimitsTableData = (
    storeFilterString?: string,
    companyCategoryFilterString?: string
  ) => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllPaymentLimitDataWithGrid(
      viewDeactivatedPaymentLimit,
      params,
      filters,
      companyCategoryFilterString,
      storeFilterString
    )
      .then((res) => {
        const data = res?.data?.Result;
        setPaymentLimitData(data?.Results);
        setPaymentLimitRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeactivated(viewDeactivatedPaymentLimit);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivated(false);
      });
  };

  const handleDeleteModalOpen = (Id: number) => {
    setSelectedPaymentLimitId(Id);
    setDeletePaymentLimitModal(true);
  };
  const deletePaymentLimitType = () => {
    if (selectedPaymentLimitId) {
      deletePaymentLimitById(selectedPaymentLimitId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getPaymentLimitsTableData();
          setDeletePaymentLimitModal(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleViewDeactivatedPaymentLimitChange = () => {
    setViewDeactivatedPaymentLimit(!viewDeactivatedPaymentLimit);
    setPage(0);
  };

  useEffect(() => {
    getPaymentLimitsTableData();
  }, [viewDeactivatedPaymentLimit, page, rowsPerPage, order, orderBy, filters]);

  const activatePaymentLimit = (row: PaymentLimitTableDataResultDTO) => {
    ActivatePaymentLimit(row.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedPaymentLimit(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const companyCategoryDropdown = () => {
    GetCompanyCategoriesDropdown()
      .then((resp) => {
        const data = resp?.data;
        setCompanyCategorySelectOptions(data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const storeDropdown = (payload: any) => {
    if (!(payload.length >= 3)) return;
    GetStoreDropdown(payload)
      .then((resp) => {
        const data = resp?.data;
        setStores(data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    companyCategoryDropdown();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    clearErrors,
    control,
  } = useForm({
    defaultValues: {
      CompanyCategories: selectedCompanyCategory,
      Stores: storesData,
    },
  });

  const onSubmit = (formData: any) => {
    const storeFilterString = formData.Stores.map(
      (store: any) => store.Id
    ).toString();
    const companyCategoryFilterString = formData.CompanyCategories.map(
      (category: any) => category.Id
    ).toString();

    setPage(0);
    if (formData.Stores.length > 0 || formData.CompanyCategories.length > 0)
      getPaymentLimitsTableData(storeFilterString, companyCategoryFilterString);
  };

  const showActionColumn = () => {
    if ((paymentLimitDelete || paymentLimitUpdate) && !deactivated) {
      return true;
    } else if (deactivated && paymentLimitActivate) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
        <Box className={style.headerLeft}>
          <Typography className="iris_table_heading">{tab}</Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={() => {
              if (filters) {
                methods.reset();
              } else {
                handleReload();
              }
            }}
            disabled={reloadButtonDisabled}
            data-testid="reload-button"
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
          {paymentLimitActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-refund-types-checkbox"
                  checked={viewDeactivatedPaymentLimit}
                  value={viewDeactivatedPaymentLimit}
                  onChange={handleViewDeactivatedPaymentLimitChange}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {paymentLimitSave && (
            <Button
              className={style.addButton}
              data-testid="add-new-rule-modal-open-button"
              onClick={() => {
                setIsEditMode(false);
                setModalOpen(true);
              }}
            >
              ADD NEW
            </Button>
          )}
        </Box>
      </Box>
      <Box
        className={style.filterWrapper}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Typography className={style.filterHeading}>Apply Filter</Typography>
        <Box className={style.wrapper}>
          <Controller
            {...register("CompanyCategories")}
            control={control}
            render={({ field, fieldState }) => (
              <Box className={style.multiSelectWidth}>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="CompanyCategories"
                    >
                      Company Type
                    </InputLabel>
                  }
                  placeHolderText={"Select company types"}
                  changeHandler={(newValue: any) => {
                    setSelectedCompanyCategory(newValue);
                    clearErrors("CompanyCategories");
                    setValue("CompanyCategories", newValue);
                  }}
                  list={companyCategorySelectOptions}
                  keyName="CompanyCategories"
                  value={selectedCompanyCategory}
                />
              </Box>
            )}
          />
          <Controller
            {...register("Stores")}
            control={control}
            render={({ field, fieldState }) => (
              <Box className={style.multiSelectWidth}>
                <MultiSelect
                  label={
                    <InputLabel className={style.inputLabel} htmlFor="Stores">
                      Store
                    </InputLabel>
                  }
                  placeHolderText={"Select stores"}
                  changeHandler={(newValue: any) => {
                    setSelectStore(newValue);
                    clearErrors("Stores");
                    setValue("Stores", newValue);
                  }}
                  list={storesData}
                  keyName="orderStore"
                  value={selectStore}
                  onChange={storeDropdown}
                />
              </Box>
            )}
          />
          <Box className={style.btnWrapper}>
            <Button type="submit" className={style.btn}>
              SEARCH
            </Button>
            <Button
              type="reset"
              className={style.secondary_btn}
              onClick={() => {
                setSelectStore([]);
                setValue("Stores", []);
                setSelectedCompanyCategory([]);
                setValue("CompanyCategories", []);
                if (filters) {
                  methods.reset();
                } else {
                  handleReload();
                }
              }}
            >
              RESET
            </Button>
          </Box>
        </Box>
      </Box>
      <div className="iris_table">
        {selectedDeactivatedPaymentLimit && (
          <ConfirmationModal
            content={"Are you sure you want to reactivate this payment limit?"}
            open={selectedDeactivatedPaymentLimit ? true : false}
            handleClose={() => {
              setSelectedDeactivatedPaymentLimit(null);
            }}
            performAction={() => {
              activatePaymentLimit(selectedDeactivatedPaymentLimit!);
              setSelectedDeactivatedPaymentLimit(null);
            }}
            Id={
              selectedDeactivatedPaymentLimit!.Id &&
              (selectedDeactivatedPaymentLimit!.Id as number)
            }
            btnOneText={"CANCEL"}
            btnTwoText={"YES"}
          />
        )}
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header: any, index: number) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={() =>
                            handleSort(
                              header.id as keyof PaymentLimitTableDataResultDTO
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">
                              {header.name === "Action" && deactivated
                                ? "Reactivate"
                                : header.name}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" && deactivated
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
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentLimitData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.Name}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.MaximumNumberOfPayment}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PercentOfCostNewOrder + "%"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PercentOfPriceNewOrder + "%"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PercentOfCostRemakeExchangeOrder + "%"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PercentOfPriceRemakeExchangeOrder + "%"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PercentOfCostWarrantyOrder + "%"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Stores && formattedCommaSeparatedString(row.Stores)}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.CompanyCategories}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedPaymentLimit ? (
                          <Switch
                            className="switchMuiRootStyle"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            checked={
                              selectedDeactivatedPaymentLimit?.Id === row.Id
                            }
                            onChange={(event) =>
                              setSelectedDeactivatedPaymentLimit(row)
                            }
                          />
                        ) : (
                          <div className="actionIconWrapper">
                            {paymentLimitUpdate && (
                              <Tooltip title="Edit" placement="top">
                                <IconButton>
                                  <Image
                                    src={editIcon}
                                    height={26}
                                    width={28}
                                    id={style.editIcon}
                                    alt="edit icon"
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedPaymentLimitId(row?.Id);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {paymentLimitDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL?.DEACTIVATE}`}
                                placement="top"
                              >
                                <IconButton>
                                  <Image
                                    src={deleteIcon}
                                    height={23}
                                    width={24}
                                    id={style.deleteIcon}
                                    alt="delete icon"
                                    data-testid={"delete-button"}
                                    onClick={() => {
                                      handleDeleteModalOpen(row?.Id);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                          </div>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {paymentLimitData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && paymentLimitData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <PrimaryModal
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddPaymentLimit
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            getPaymentLimitsTableData={getPaymentLimitsTableData}
            selectedPaymentLimitId={selectedPaymentLimitId}
          />
        }
        cstmStyle={"managedCareClaimPatientFileModal"}
      />
      {deletePaymentLimitModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this payment limit?"
          open={deletePaymentLimitModal}
          handleClose={() => {
            setDeletePaymentLimitModal(false);
            setSelectedPaymentLimitId(0);
          }}
          performAction={deletePaymentLimitType}
          Id={selectedPaymentLimitId && (selectedPaymentLimitId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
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
      <CustomTablePagination
        dataCount={paymentLimitRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default PaymentLimit;
