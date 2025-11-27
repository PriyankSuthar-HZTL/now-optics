import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  AddNewStoreConstants,
  TenderTypeHeader,
} from "@/constants/store.constants";

import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  SelectChangeEvent,
  AlertColor,
  Typography,
  InputLabel,
  TextField,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import style from "./AddTenderType.module.scss";

import { IconDTO } from "../../../../../../../host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";

import editIcon from "../../../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../../../assets/Images/icons/deleteIcon.svg";

import {
  AddNewTenderTypeFormDTO,
  TenderTypeMockDTO,
  TenderTypeTableMockDTO,
} from "@/types/tenderType.types";
import { AddTenderTypeConstants } from "@/constants/tendetType.constants";
import { MESSAGES } from "@/constants/store.constants";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../../../../contexts/Snackbar/SnackbarContext";
import { SelectOption } from "@/types/common.types";
import {
  AddStoreTenderTypeDetails,
  GetAllTenderTypes,
  GetTenderType,
  RemoveStoreTenderType,
  UpdateStoreTenderTypeDetails,
} from "@/service/store.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { storeAction } from "@root/host/src/store/reducer/storeSetupReducer";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { SortOrder } from "@/types/BaseInput.types";
import { useFormContext } from "react-hook-form";

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const AddTenderTypeTable = (props: {
  isStoreEditMode?: boolean;
  editStoreId?: number;
  handleCloseModal: React.Dispatch<React.SetStateAction<boolean>>;
  canUpdateStoreTenderType: boolean;
  canRemoveTenderType: boolean;
  canSaveTenderType: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const dispatch = useAppDispatch();
  const tenderTypeData = useAppSelector(
    (state) => state.storeSetup.tenderTypes
  );
  const {
    isStoreEditMode,
    editStoreId,
    canRemoveTenderType,
    canUpdateStoreTenderType,
    canSaveTenderType,
  } = props;
  const [page, setPage] = React.useState<number>(0);
  const { setValue } = useFormContext();
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [tenderTypeDataInfo, setTenderTypeDataInfo] = React.useState<
    TenderTypeTableMockDTO[]
  >([]);
  const [addNewTenderTypeModalOpen, setAddNewTenderTypeModalOpen] =
    React.useState(false);
  const [paymentType, setPaymentType] = React.useState<SelectOption[]>([]);
  const [openTenderTypeDeleteModal, setOpenTenderTypeDeleteModal] =
    React.useState<boolean>(false);
  const [deleteTenderTypeId, setDeleteTenderTypeId] =
    React.useState<string>("");
  const [formValues, setFormValues] = React.useState<AddNewTenderTypeFormDTO>({
    PaymentTypeId: {
      value: "",
      error: false,
      errorMessage: AddTenderTypeConstants.ERROR.PAYMENT_TYPE_ID.req,
    },
    BackAccount: {
      value: "",
      error: false,
      errorMessage: AddTenderTypeConstants.ERROR.BANK_ACCOUNT.req,
    },
    MainAccount: {
      value: "",
      error: false,
      errorMessage: AddTenderTypeConstants.ERROR.MAIN_ACCOUNT.req,
    },
  });
  const [isTenderTypeEditMode, setIsTenderTypeEditMode] =
    React.useState<boolean>(false);
  const [tenderTypeEditId, setTenderTypeEditId] = React.useState<string>("");
  const [filters, setFilters] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(TenderTypeHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const handleClose = () => {
    setAddNewTenderTypeModalOpen(false);
  };
  const [tenderDataRowCount, setTenderDataRowCount] = React.useState<number>(0);

  const handleAddNewTenderTypeModalOpen = () => {
    setAddNewTenderTypeModalOpen(true);
    setFormValues({
      PaymentTypeId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      BackAccount: {
        value: "",
        error: false,
        errorMessage: "",
      },
      MainAccount: {
        value: "",
        error: false,
        errorMessage: "",
      },
    });
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    if (rowsPerPage <= tenderTypeData?.length) {
      for (let i = 0; i < rowsPerPage; i++) {
        setTenderTypeDataInfo((prev) => [...prev, tenderTypeData[i]]);
      }
    }
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const getTenderTypeSelectOptions = () => {
    GetTenderType()
      .then((res) => {
        const data = res?.data?.Result;
        setPaymentType(data);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const validateForm = () => {
    let newFormValues = { ...formValues };
    let isFormValid = true;
    if (!formValues.PaymentTypeId.value) {
      newFormValues = {
        ...newFormValues,
        PaymentTypeId: {
          ...newFormValues.PaymentTypeId,
          error: true,
        },
      };
      isFormValid = false;
    }

    if (!formValues.BackAccount.value) {
      newFormValues = {
        ...newFormValues,
        BackAccount: {
          ...newFormValues.BackAccount,
          error: true,
        },
      };
      isFormValid = false;
    }

    if (!formValues.MainAccount.value) {
      newFormValues = {
        ...newFormValues,
        MainAccount: {
          ...newFormValues.MainAccount,
          error: true,
        },
      };
      isFormValid = false;
    }

    setFormValues(newFormValues);
    return isFormValid;
  };

  const uniqueId = () => {
    const dateString = Date.now().toString(36);
    const randomness = Math.random().toString(36).substr(2);
    return dateString + randomness;
  };

  const resetFormValues = () => {
    setFormValues({
      PaymentTypeId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      BackAccount: {
        value: "",
        error: false,
        errorMessage: "",
      },
      MainAccount: {
        value: "",
        error: false,
        errorMessage: "",
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateForm();

    if (!isFormValid) {
      showSnackBar(
        AddTenderTypeConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }

    let paymentDescription = paymentType?.find(
      (eachPaymentType) =>
        eachPaymentType.Id === +formValues.PaymentTypeId.value
    );
    let tenderTypeDesc = tenderTypeDataInfo?.find(
      (eachTenderType) =>
        eachTenderType.PaymentTypeId === formValues.PaymentTypeId.value
    );

    if (isTenderTypeEditMode) {
      let tenderTypeForm = {
        storeId: editStoreId!,
        Id: tenderTypeEditId,
        PaymentTypeId: formValues.PaymentTypeId.value,
        BankAccount: formValues.BackAccount.value,
        MainAccount: formValues.MainAccount.value,
        Description: paymentDescription ? paymentDescription.Description : "",
        TenderType: tenderTypeDesc ? tenderTypeDesc.TenderType : "",
      };

      if (editStoreId === 0) {
        dispatch(storeAction.editTenderType(tenderTypeForm));
        setIsTenderTypeEditMode(false);
        setAddNewTenderTypeModalOpen(false);
      } else {
        UpdateStoreTenderTypeDetails(tenderTypeForm)
          .then((res) => {
            const data = res?.data;
            showSnackBar(
              data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            dispatch(storeAction.editTenderType(tenderTypeForm));
            setAddNewTenderTypeModalOpen(false);
            setIsTenderTypeEditMode(false);
            setTenderTypeDataInfo([...tenderTypeDataInfo]);
            resetFormValues();
          })
          .catch((err) => {
            showSnackBar(
              err?.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    } else if (!isTenderTypeEditMode && editStoreId!) {
      let tenderTypeForm: any = {
        storeId: editStoreId!,
        PaymentTypeId: formValues.PaymentTypeId.value,
        BankAccount: formValues.BackAccount.value,
        MainAccount: formValues.MainAccount.value,
      };

      const isPresent = tenderTypeDataInfo.filter(
        (eachTenderType) =>
          eachTenderType.PaymentTypeId === formValues.PaymentTypeId.value
      );
      if (isPresent.length) {
        showSnackBar(
          AddTenderTypeConstants.ERROR.ADD_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }

      AddStoreTenderTypeDetails(tenderTypeForm)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          tenderTypeForm.Description = paymentDescription
            ? paymentDescription.Description
            : "";
          tenderTypeForm.TenderType = tenderTypeDesc
            ? tenderTypeDesc.TenderType
            : "";
          dispatch(storeAction.addNewTenderType(tenderTypeForm));
          setTenderTypeDataInfo([...tenderTypeDataInfo, tenderTypeForm]);
          setAddNewTenderTypeModalOpen(false);
          setIsTenderTypeEditMode(false);
          resetFormValues();
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      let tenderTypeForm = {
        Id: uniqueId(),
        PaymentTypeId: formValues.PaymentTypeId.value,
        BankAccount: formValues.BackAccount.value,
        MainAccount: formValues.MainAccount.value,
        Description: paymentDescription ? paymentDescription.Description : "",
        TenderType: tenderTypeDesc ? tenderTypeDesc.TenderType : "",
      };

      const isPresent = tenderTypeDataInfo.filter(
        (eachTenderType) =>
          eachTenderType.PaymentTypeId === formValues.PaymentTypeId.value
      );

      if (isPresent.length) {
        showSnackBar(
          AddTenderTypeConstants.ERROR.ADD_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }

      dispatch(storeAction.addNewTenderType(tenderTypeForm));
      setTenderTypeDataInfo([...tenderTypeDataInfo, tenderTypeForm]);
      setAddNewTenderTypeModalOpen(false);
      resetFormValues();
    }
  };

  const handleDeleteTenderType = (id: string) => {
    setDeleteTenderTypeId(id);
    setOpenTenderTypeDeleteModal(true);
  };

  const handleTenderTypeEdit = (tenderType: TenderTypeMockDTO) => {
    setAddNewTenderTypeModalOpen(true);
    setIsTenderTypeEditMode(true);
    setTenderTypeEditId(tenderType.Id);
    setFormValues({
      PaymentTypeId: {
        value: tenderType.PaymentTypeId,
        error: false,
        errorMessage: AddTenderTypeConstants.ERROR.PAYMENT_TYPE_ID.req,
      },
      BackAccount: {
        value: tenderType.BankAccount,
        error: false,
        errorMessage: AddTenderTypeConstants.ERROR.BANK_ACCOUNT.req,
      },
      MainAccount: {
        value: tenderType.MainAccount,
        error: false,
        errorMessage: AddTenderTypeConstants.ERROR.MAIN_ACCOUNT.req,
      },
    });
  };

  const deleteTenderType = (id: number) => {
    if (tenderTypeData.length === 1) {
      showSnackBar(
        AddNewStoreConstants.ERROR.TENDER_TYPE.req,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    } else {
      if (editStoreId) {
        RemoveStoreTenderType(id)
          .then((res) => {
            const data = res?.data?.SuccessMessage;
            showSnackBar(data, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
            getAllTenderTypes();
            setOpenTenderTypeDeleteModal(false);
          })
          .catch((err) => {
            showSnackBar(
              err?.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else {
        dispatch(storeAction.deleteTenderType(deleteTenderTypeId));
        setOpenTenderTypeDeleteModal(false);
      }
    }
  };

  useEffect(() => {
    if (tenderTypeData?.length && !isStoreEditMode) {
      setTenderTypeDataInfo(tenderTypeData);
      const totalPage = Math.ceil(tenderTypeData.length / rowsPerPage);
      setTenderDataRowCount(tenderTypeData.length);
      setPage(totalPage);
    }
  }, [tenderTypeData]);

  useEffect(() => {
    if (isStoreEditMode && tenderTypeData?.length) {
      setTenderTypeDataInfo(tenderTypeData);
    }
  }, [tenderTypeData]);

  useEffect(() => {
    getTenderTypeSelectOptions();
  }, []);

  useNonInitialEffect(() => {
    if (!filters) {
      setTenderTypeDataInfo(tenderTypeData);
    } else if (filters && !editStoreId) {
      let filterArr = filters.split(",").map((eachFilter) => ({
        columnName: eachFilter.split(":")[0],
        filterType: eachFilter.split(":")[1],
        filterValue: eachFilter.split(":")[2],
      }));
      let filterData: TenderTypeTableMockDTO[] = [];
      filterArr.forEach((eachFilter) => {
        if (eachFilter.filterType === "contain") {
          filterData = tenderTypeDataInfo.filter(
            (eachTenderType: TenderTypeTableMockDTO) => {
              return eachTenderType[
                eachFilter.columnName as keyof typeof eachTenderType
              ].includes(eachFilter.filterValue);
            }
          );
        } else if (eachFilter.filterType === "startswith") {
          filterData = tenderTypeDataInfo.filter(
            (eachTenderType: TenderTypeTableMockDTO) => {
              return eachTenderType[
                eachFilter.columnName as keyof typeof eachTenderType
              ].startsWith(eachFilter.filterValue);
            }
          );
        } else if (eachFilter.filterType === "endswith") {
          filterData = tenderTypeDataInfo.filter(
            (eachTenderType: TenderTypeTableMockDTO) => {
              return eachTenderType[
                eachFilter.columnName as keyof typeof eachTenderType
              ].endsWith(eachFilter.filterValue);
            }
          );
        }
      });
      setTenderTypeDataInfo(filterData);
    }
  }, [filters]);

  const getAllTenderTypes = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllTenderTypes(editStoreId!, params, filters || "")
      .then((res) => {
        const data = res?.data?.Result?.Results;
        setTenderDataRowCount(res?.data?.Result?.RowCount);
        if (data?.length) {
          dispatch(storeAction.updateTenderType(data));
          setTenderTypeDataInfo(data);
        } else {
          dispatch(storeAction.emptyTenderType());
          setTenderTypeDataInfo(data);
        }
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (!isStoreEditMode && tenderTypeData?.length) {
      dispatch(storeAction.emptyTenderType());
      setTenderTypeDataInfo([]);
    }
  }, []);

  useEffect(() => {
    if (tenderTypeData?.length) {
      let tenderTypeInfo = [];
      tenderTypeInfo = tenderTypeData.map(
        (eachTenderType: TenderTypeTableMockDTO) => {
          return {
            PaymentTypeId: eachTenderType.PaymentTypeId,
            MainAccount: eachTenderType.MainAccount,
            BankAccount: eachTenderType.BankAccount,
          };
        }
      );
      setValue("storePaymentTypeMappings", [...tenderTypeInfo]);
    }
  }, [tenderTypeData, page, rowsPerPage]);

  React.useEffect(() => {
    if (isStoreEditMode && editStoreId) {
      getAllTenderTypes();
    }
  }, [isStoreEditMode, editStoreId, filters, rowsPerPage, page]);

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
        <Box className={style.headerRight}>
          {(!isStoreEditMode || (isStoreEditMode && canSaveTenderType)) && (
            <Button
              className={style.addButton}
              data-testid="add-new-store-tender-type"
              onClick={handleAddNewTenderTypeModalOpen}
            >
              ADD
            </Button>
          )}
        </Box>
      </Box>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {TenderTypeHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      <span className="tableHeadText">{header.name}</span>
                      <div>
                        {header.isFilter ? (
                          <div
                            onClick={(e) =>
                              methods.handleFilterClick(e, header, index)
                            }
                            className={style.headerIcon}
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
                      </div>
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            {tenderTypeDataInfo?.length ? (
              <TableBody>
                {tenderTypeDataInfo.map(
                  (row: TenderTypeTableMockDTO, index: number) => {
                    return (
                      <TableRow
                        key={index}
                        data-testid="tender-type-table-rows"
                      >
                        <TableCell className="tableRowContent">
                          {row?.TenderType || row?.Description}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.BankAccount}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.MainAccount}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          id={style.actionBtnContainer}
                        >
                          {(!isStoreEditMode ||
                            (isStoreEditMode && canUpdateStoreTenderType)) && (
                            <Image
                              src={editIcon}
                              width={24}
                              height={20}
                              alt="edit icon"
                              onClick={() => handleTenderTypeEdit(row)}
                            />
                          )}
                          {(!isStoreEditMode ||
                            (isStoreEditMode && canRemoveTenderType)) && (
                            <Image
                              src={deleteIcon}
                              width={16}
                              height={20}
                              alt="delete icon"
                              onClick={() => handleDeleteTenderType(row?.Id)}
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  }
                )}
              </TableBody>
            ) : (
              <TableBody>
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell colSpan={6}>No Record Found</TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={tenderDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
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
          />
        ) : null}
      </div>
      <PrimaryModal
        cstmStyle={"marketingDmaAddModal"}
        modalOpen={addNewTenderTypeModalOpen}
        setModalOpen={setAddNewTenderTypeModalOpen}
        modalInner={
          <Box className={style.addModalTenderType}>
            <Box className={style.modalHeader}>
              <Typography
                className={style.modalHeading}
                variant="h6"
                component="h2"
              >
                {isTenderTypeEditMode ? "Edit Tender Type" : "Add Tender Type"}
              </Typography>
              <Button
                className={style.crossBtn}
                data-testid="add-new-marketing-dma-modal-close-button"
                onClick={handleClose}
                aria-label="close"
              >
                <IconSVG
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="var(--black)"
                  name="modal_cross"
                />
              </Button>
            </Box>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              data-testid="add-new-marketing-dma-form"
            >
              <Box className={style.formGroup}>
                <div className={style.formRowContainer}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="addNewTenderTypePaymentTypeId"
                    >
                      Payment Type*
                    </InputLabel>
                    <Select
                      labelId="addNewTenderTypePaymentTypeId"
                      id="addNewTenderTypePaymentTypeId"
                      name="PaymentTypeId"
                      className={style.selectInput}
                      value={formValues.PaymentTypeId?.value}
                      onChange={handleSelectChange}
                      data-testid="add-new-tender-type-payment-type-id"
                      displayEmpty
                      error={formValues.PaymentTypeId?.error}
                    >
                      <MenuItem value="" selected>
                        {AddTenderTypeConstants.PLACEHOLDER.PAYMENT_TYPE}
                      </MenuItem>
                      {paymentType?.map((option: SelectOption) => {
                        return (
                          <MenuItem value={option.Id} key={option.Id}>
                            {option.Description}
                          </MenuItem>
                        );
                      })}
                    </Select>
                    {formValues.PaymentTypeId.error && (
                      <FormHelperText className={style.errorHelperText}>
                        {formValues.PaymentTypeId?.errorMessage}
                      </FormHelperText>
                    )}
                  </div>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="addNewTenderTypeBankAccount"
                    >
                      Bank Account*
                    </InputLabel>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="addNewTenderTypeBankAccount"
                      placeholder={
                        AddTenderTypeConstants.PLACEHOLDER.BANK_ACCOUNT
                      }
                      name="BackAccount"
                      type="text"
                      className={style.textInput}
                      value={formValues.BackAccount?.value || ""}
                      onChange={handleTextFieldChange}
                      data-testid="add-new-tender-type-bank-account"
                      error={formValues.BackAccount.error}
                      helperText={
                        formValues.BackAccount.error &&
                        formValues.BackAccount.errorMessage
                      }
                    />
                  </div>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="addNewTenderTypeMainAccount"
                    >
                      Main Account*
                    </InputLabel>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="addNewTenderTypeMainAccount"
                      placeholder={
                        AddTenderTypeConstants.PLACEHOLDER.MAIN_ACCOUNT
                      }
                      name="MainAccount"
                      type="text"
                      className={style.textInput}
                      value={formValues.MainAccount?.value || ""}
                      onChange={handleTextFieldChange}
                      data-testid="add-new-tender-type-main-account"
                      error={formValues.MainAccount.error}
                      helperText={
                        formValues.MainAccount.error &&
                        formValues.MainAccount.errorMessage
                      }
                    />
                  </div>
                </div>
              </Box>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className={`rightAlignedActionBtn ${style.addButton}`}
                data-testid="add-new-marketing-dma-submit-button"
              >
                {isTenderTypeEditMode ? "Save" : "Add"}
              </Button>
            </Box>
          </Box>
        }
      />
      {openTenderTypeDeleteModal && (
        <ConfirmationModal
          content={MESSAGES.DELETE_TENDER_TYPE}
          open={openTenderTypeDeleteModal}
          handleClose={() => {
            setOpenTenderTypeDeleteModal(false);
            setDeleteTenderTypeId("");
          }}
          performAction={() => {
            deleteTenderType(+deleteTenderTypeId);
          }}
          Id={+deleteTenderTypeId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
};

export default AddTenderTypeTable;
