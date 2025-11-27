import React, { useEffect, useState } from "react";
import style from "./UpdateStatus.module.scss";
import {
  Box,
  Button,
  Grid,
  InputLabel,
  TextField,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableSortLabel,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useRouter } from "next/router";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  isEnter,
  orderNumberRegex,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import {
  SelectOption,
  UpdateStatusFormDTO,
  UserStatusTableHeaderDTO,
  UpdateStatusTableOrderNumberTrayDTO,
} from "@/types/jobTracking.types";
import {
  UpdateStatusConstants,
  UpdateStatusTableHeader,
  UpdateStatusTableOrderNumberTrayHeader,
} from "@/constants/jobTracking.constants";
import MultiSelect from "@/components/multiselect/MultiSelect";

import { GetStoreDropdown } from "@root/host/src/service/common.service";
import SingleSelect from "@/components/multiselect/SingleSelect";
import {
  GetOrderStatusApi,
  GetUpdateStatusGridApi,
  PostUpdateStatusApi,
  PostVerifyOrderTrayNumberApi,
} from "@/service/jobTracking.service";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import RetraceModal from "./RetraceModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const UpdateStatus = () => {
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();
  const loading = useAxiosLoader();
  const [formValues, setFormValues] = React.useState<UpdateStatusFormDTO>({
    orderStatusId: {
      value: 0,
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.ORDER_STATUS_ID,
    },
    storeNumber: {
      value: "",
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.STORE_NUMBER,
    },
    remark: {
      value: "",
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.REMARK,
    },
    orderNumbers: {
      value: [],
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
    },
    trayNumbers: {
      value: [],
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.TRAY_NUMBER,
    },
    orderTrayNumber: {
      value: "",
      error: false,
      errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
    },
  });
  const [orderNumberSelectOptions, setOrderNumberSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderNumberSelectData, setOrderNumberSelectData] = useState<
    SelectOption[]
  >([]);
  const [getOrderNumberText, setOrderNumberText] = useState<string>("");

  const [traySelectOptions, setTraySelectOptions] = useState<SelectOption[]>(
    []
  );
  const [traySelectData, setTraySelectData] = useState<SelectOption[]>([]);
  const [getTrayText, setTrayText] = useState<string>("");

  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [storeSelectData, setStoreSelectData] = useState<SelectOption>();
  const [getStoreText, setStoreText] = useState<string>("");
  const [getloading, setLoading] = useState<boolean>(false);

  const [orderStatusOptions, setOrderStatusOptions] = useState<
    SelectOption[] | null
  >([]);
  const [orderStatusSelectData, setOrderStatusSelectData] =
    useState<SelectOption | null>();
  const [getOrderStatusText, setOrderStatusText] = useState<string>("");
  const [getTableData, setTableData] = useState<UserStatusTableHeaderDTO[]>([]);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"desc" | "asc">("asc");
  const [orderBy, setOrderBy] = React.useState<string | null>("OrderNumber");
  const [filters, setFilter] = useState("");
  const [dataRowCount, setDataRowCount] = useState<number>(0);
  const [getBatchId, setBatchId] = useState<string>("");
  const [getCheckCDCView, setCheckCDCView] = useState<boolean>(false);
  const [openRetraceModal, setOpenRetraceModal] = useState<boolean>(false);
  const [pendingRetraceTrays, setPendingRetraceTrays] = useState<
    SelectOption[]
  >([]);
  const [pendingOrderForRetrace, setPendingOrderForRetrace] =
    useState<string>("");
  const [getValidateOrderTrayData, setValidateOrderTrayData] = useState<
    UpdateStatusTableOrderNumberTrayDTO[]
  >([]);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(UpdateStatusTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleRetraceModalAction = (action: "yes" | "no") => {
    let updatedOrderNumbers: SelectOption[] = [];
    if (pendingOrderForRetrace) {
      const retraceObj = {
        Id: 1,
        Code: pendingOrderForRetrace,
        Description: pendingOrderForRetrace,
        isRetraceRequired: action === "yes" ? true : false,
      }
      updatedOrderNumbers = [...orderNumberSelectData, retraceObj];
      setOrderNumberSelectData(updatedOrderNumbers);
    }

    // Tray numbers remain unchanged
    let updatedTrayNumbers: SelectOption[] = [];
    if (pendingRetraceTrays && pendingRetraceTrays.length > 0) {
      updatedTrayNumbers = pendingRetraceTrays;
      setTraySelectData(updatedTrayNumbers);
    }

    // Single setFormValues call for both
    setFormValues((prev) => ({
      ...prev,
      orderNumbers: {
        ...prev.orderNumbers,
        value: updatedOrderNumbers.map((item) => item.Code),
      },
      trayNumbers: {
        ...prev.trayNumbers,
        value: updatedTrayNumbers.map((item) => item.Code),
      },
      orderTrayNumber: {
        value: "",
        error: false,
        errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
      }
    }));

    // Clear pending state and close modal
    setPendingOrderForRetrace("");
    setPendingRetraceTrays(()=>[]);
    setOpenRetraceModal(false);
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    if (name === "orderTrayNumber" && isEnter.test(value)) {
      value = value.trim();
      let _item: SelectOption[] = [];
      let _itemTray: SelectOption[] = [];
      let inValidNumber: string[] = [];
      const _value = [
        ...value.split("\n"),
        ...orderNumberSelectData.map((item: SelectOption) => item.Code),
        ...traySelectData.map((item: SelectOption) => item),
      ];

      const uniqueArray = _value.filter(function (item, pos) {
        return _value.indexOf(item) == pos;
      });
      uniqueArray.forEach((item: string | SelectOption) => {
        const code = typeof item === "string" ? item : item.Code;
        if (code.length !== 0 && code.length <= 15) {
          if (code.length <= 6) {
            _itemTray?.push({ Id: 1, Code: code, Description: code });
          } else if (code.length > 6) {
            // Preserve isRetraceRequired if already selected
            const existing = orderNumberSelectData.find(
              (selected) => selected.Code === code
            );
            _item?.push({
              Id: 1,
              Code: code,
              Description: code,
              isRetraceRequired: existing?.isRetraceRequired || false,
            });
          }
        } else {
          code !== "" && inValidNumber.push(code);
        }
      });

      if (inValidNumber.length !== 0) {
        showSnackBar(
          UpdateStatusConstants.ERROR.INVALID_NUMBER + inValidNumber.join(", "),
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }

      if (
        (formValues?.storeNumber?.value === "" ||
          formValues?.storeNumber?.value === undefined ||
          formValues?.storeNumber?.value === null) &&
        formValues?.orderStatusId?.value !== 0
      ) {
        const _resItem: SelectOption[] = [..._item];
        const _resItemTray: SelectOption[] = [..._itemTray];
        if (
          orderStatusSelectData?.Description?.toLowerCase() ===
            "quality review" &&
          value.length > 6 &&
          value.length <= 15
        ) {
          setOpenRetraceModal(true);
          setPendingOrderForRetrace(value);
          setPendingRetraceTrays(_resItemTray);
          return;
        }
        setOrderNumberSelectData([..._resItem]);
        setTraySelectData([..._resItemTray]);
        setFormValues({
          ...formValues,
          orderTrayNumber: {
            value: "",
            error: false,
            errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
          },
          orderNumbers: {
            value: [..._resItem.map((item: SelectOption) => item.Code)],
            error: false,
            errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
          },
          trayNumbers: {
            value: [..._resItemTray.map((item: SelectOption) => item.Code)],
            error: false,
            errorMessage: UpdateStatusConstants.ERROR.TRAY_NUMBER,
          },
        });
        value = "";
      } else if (
        (formValues?.storeNumber?.value !== "" ||
          formValues?.storeNumber?.value !== undefined ||
          formValues?.storeNumber?.value !== null) &&
        formValues?.orderStatusId?.value !== 0
      ) {
        const _postVerifyOrderTrayNumberParam = {
          orderStatusCodeId: formValues?.orderStatusId?.value,
          orderNumbers: _item.map((item: SelectOption) => item.Code),
          trayNumbers: _itemTray.map((item: SelectOption) => Number(item.Code)),
          storeNumber: formValues?.storeNumber?.value,
        };
        const token = await fetchRecaptchaToken("PostVerify_Order_Tray_Number");
        PostVerifyOrderTrayNumberApi(_postVerifyOrderTrayNumberParam, token)
          .then((res: any) => {
            const result = res.data.Result;
            let _validateOrderTrayData = [...getValidateOrderTrayData];
            result?.OrderNumbers?.forEach((item: any) => {
              _validateOrderTrayData.push({
                OrderNumber: item.OrderNumber,
                TrayNumber: null,
                IsValid: item.IsValid,
                Reason: item.Reason,
              });
            });
            result?.TrayNumbers?.forEach((item: any) => {
              _validateOrderTrayData.push({
                OrderNumber: null,
                TrayNumber: item.TrayNumber,
                IsValid: item.IsValid,
                Reason: item.Reason,
              });
            });

            setValidateOrderTrayData(_validateOrderTrayData);
            const _resItem: SelectOption[] = [];
            const _resItemTray: SelectOption[] = [];
            result?.OrderNumbers?.forEach((item: any) => {
              if (item.IsValid) {
                _resItem.push({
                  Id: 1,
                  Code: item.OrderNumber,
                  Description: item.OrderNumber,
                });
              }
            });
            result?.TrayNumbers?.forEach((item: any) => {
              if (item.IsValid) {
                _resItemTray.push({
                  Id: 1,
                  Code: item.TrayNumber,
                  Description: item.TrayNumber,
                });
              }
            });
            if (
              orderStatusSelectData?.Description?.toLowerCase() ===
                "quality review" &&
              value.length > 6 &&
              value.length <= 15
            ) {
              if (!_resItem.find((item) => item.Code === value)) {
                return;
              }
              setOpenRetraceModal(true);

              setPendingOrderForRetrace(
                _resItem.find((item) => item.Code === value)?.Code || ""
              );
              setPendingRetraceTrays(_resItemTray);
              return;
            }
            setOrderNumberSelectData([..._resItem]);
            setTraySelectData([..._resItemTray]);
            setFormValues({
              ...formValues,
              orderTrayNumber: {
                value: "",
                error: false,
                errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
              },
              orderNumbers: {
                value: [..._resItem.map((item: SelectOption) => item.Code)],
                error: false,
                errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
              },
              trayNumbers: {
                value: [..._resItemTray.map((item: SelectOption) => item.Code)],
                error: false,
                errorMessage: UpdateStatusConstants.ERROR.TRAY_NUMBER,
              },
            });
            value = "";
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    } else if (name === "orderTrayNumber" && !orderNumberRegex.test(value)) {
      setFormValues({
        ...formValues,
        orderTrayNumber: {
          value,
          error: true,
          errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
        },
      });
    } else {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
      });
    }
  };
  useEffect(() => {
    if (getStoreText.length >= 3) {
      setLoading(true);
      GetStoreDropdown(getStoreText)
        .then((res) => {
          setStoreOptions(res.data.Result);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getStoreText]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];

      if (
        currentField !== "trayNumbers" &&
        currentField !== "orderNumbers" &&
        currentField !== "orderTrayNumber" &&
        currentField !== "storeNumber"
      ) {
        const currentValue =
          formValues[currentField as keyof typeof formValues]?.value;
        if (!currentValue) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: true,
            },
          };
        } else {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: false,
            },
          };
        }
      } else if (
        currentField === "orderTrayNumber" ||
        currentField === "trayNumbers" ||
        currentField === "orderNumbers"
      ) {
        let _error = true;
        if (orderNumberSelectData.length !== 0 || traySelectData.length !== 0) {
          _error = false;
        }
        newFormValues = {
          ...newFormValues,
          orderTrayNumber: {
            value: "",
            error: _error,
            errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
          },
          trayNumbers: {
            value: traySelectData.map((obj) => obj.Code),
            error: _error,
            errorMessage: UpdateStatusConstants.ERROR.TRAY_NUMBER,
          },
          orderNumbers: {
            value: orderNumberSelectData.map((obj) => {
              return {
                orderNumber: obj.Code,
                isRetraceRequired: obj.isRetraceRequired || false,
              };
            }),
            error: _error,
            errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
          },
        };
      }
    }
    setFormValues(newFormValues);
    const tempOrder = newFormValues.orderNumbers.value as string[];
    const isOrderNumPass =
      Array.isArray(tempOrder) && tempOrder.length
        ? tempOrder.every((str: any) =>
            orderNumberRegex.test(str.orderNumber.toString())
          )
        : true;
    const tempTray = newFormValues.trayNumbers.value as string[];
    const isTrayNumPass =
      Array.isArray(tempTray) && tempTray.length
        ? tempTray.every((str) => orderNumberRegex.test(str.toString()))
        : true;
    if (
      !(
        newFormValues.orderStatusId.error ||
        newFormValues.orderNumbers.error ||
        newFormValues.trayNumbers.error ||
        newFormValues.storeNumber.error ||
        newFormValues?.remark?.error ||
        !isOrderNumPass ||
        !isTrayNumPass
      )
    ) {
      const _postUpdateStatusApi = {
        orderStatusCodeId: newFormValues.orderStatusId.value,
        orderNumbers: newFormValues.orderNumbers.value,
        trayNumbers: newFormValues.trayNumbers.value.map((obj) => Number(obj)),
        storeNumber: newFormValues?.storeNumber?.value || "",
        remark: newFormValues?.remark?.value || "",
      };
      const token = await fetchRecaptchaToken("Update_Status");
      PostUpdateStatusApi(_postUpdateStatusApi, token)
        .then((res: any) => {
          const result = res.data.Result.BatchId;
          //TODO Just For Testing
          // const result = DummyBatchId;
          setValidateOrderTrayData([]);
          setBatchId(result);
          setFormValues({
            orderStatusId: {
              value: 0,
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.ORDER_STATUS_ID,
            },
            storeNumber: {
              value: "",
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.STORE_NUMBER,
            },
            remark: {
              value: "",
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.REMARK,
            },
            orderNumbers: {
              value: [],
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
            },
            trayNumbers: {
              value: [],
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.TRAY_NUMBER,
            },
            orderTrayNumber: {
              value: "",
              error: false,
              errorMessage: UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
            },
          });
          setOrderNumberSelectData([]);
          setTraySelectData([]);

          setOrderNumberSelectOptions([]);
          setTraySelectOptions([]);

          setOrderStatusSelectData(null);
          setOrderStatusText("");
          setStoreSelectData(null as unknown as SelectOption);
          setStoreOptions([]);
          setStoreText("");
          showSnackBar(
            res.data.SuccessMessage
              ? res.data.SuccessMessage
              : "Order status update batch created successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      showSnackBar(
        newFormValues?.remark?.error
          ? UpdateStatusConstants.ERROR.REMARK
          : UpdateStatusConstants.ERROR.ORDER_TRAY_NUMBER,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getUpdateStatusGridData = (batchId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetUpdateStatusGridApi(getBatchId, params, filters || "")
      .then((res: any) => {
        const result = res.data.Result;
        setDataRowCount(result?.RowCount);
        setTableData(result?.Results as UserStatusTableHeaderDTO[]);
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
    if (getBatchId !== "") {
      getUpdateStatusGridData(getBatchId);
    }
  }, [page, rowsPerPage, order, orderBy, filters, getBatchId]);

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "orderNumbers":
        setOrderNumberSelectData(newValue);
        break;
      case "trayNumbers":
        setTraySelectData(newValue);
        break;
    }
  };

  const handleChangeSingleselectDropDown = (
    newValue: SelectOption,
    keyName: string
  ) => {
    switch (keyName) {
      case "store":
        setStoreSelectData(newValue);
        setFormValues({
          ...formValues,
          storeNumber: {
            value: newValue?.Code,
            error: false,
            errorMessage: UpdateStatusConstants.ERROR.STORE_NUMBER,
          },
        });
        break;
      case "orderStatus":
        setOrderStatusSelectData(newValue);
        setFormValues({
          ...formValues,
          orderStatusId: {
            value: newValue?.Id === undefined ? 0 : (newValue?.Id as number),
            error: false,
            errorMessage: UpdateStatusConstants.ERROR.ORDER_STATUS_ID,
          },
        });
        break;
    }
  };
  useEffect(() => {
    GetOrderStatusApi()
      .then((res: any) => {
        setOrderStatusOptions(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });

    setCheckCDCView(true);
  }, []);

  const handleSort = (fieldKey: keyof UserStatusTableHeaderDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  return (
    <>
      {getCheckCDCView ? (
        <Box className={style.addUpdateStatusModalWrapper}>
          <Box className="cardSection">
            <div className={style.headingLeft}>
              <Typography className="iris_table_heading">
                Status Update
              </Typography>
            </div>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              data-testid="add-user-role-form"
            >
              <Box className={style.formGroup}>
                <Grid container spacing={0}>
                  <Grid item xs={6} lg={6}>
                    <div className={style.formFieldContainer}>
                      <SingleSelect
                        data-testid="store-test-id"
                        label={
                          <InputLabel
                            className={style.inputLabel}
                            htmlFor="orderStatus"
                          >
                            Order Status *
                          </InputLabel>
                        }
                        changeHandler={handleChangeSingleselectDropDown}
                        list={
                          orderStatusOptions && orderStatusOptions.length > 0
                            ? orderStatusOptions
                            : []
                        }
                        keyName={"orderStatus"}
                        value={orderStatusSelectData as SelectOption}
                        onChange={setOrderStatusText}
                        loading={getloading}
                        placeHolderText={
                          UpdateStatusConstants.PLACEHOLDER.ORDER_STATUS_ID
                        }
                        err={formValues.orderStatusId}
                      />
                    </div>
                  </Grid>
                  <Grid item xs={6} lg={6}>
                    <div className={style.formFieldContainer}>
                      <SingleSelect
                        data-testid="store-test-id"
                        label={
                          <InputLabel
                            className={style.inputLabel}
                            htmlFor="storeNumber"
                          >
                            Store Number
                          </InputLabel>
                        }
                        changeHandler={handleChangeSingleselectDropDown}
                        list={storeOptions}
                        keyName={"store"}
                        value={storeSelectData as SelectOption}
                        onChange={setStoreText}
                        loading={getloading}
                        placeHolderText={
                          UpdateStatusConstants.PLACEHOLDER.STORE_NUMBER
                        }
                        err={formValues.storeNumber}
                      />
                    </div>
                  </Grid>
                  <Grid item xs={6} lg={6}>
                    <div className={style.formFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="orderTrayNumber"
                      >
                        Enter/Scan Order Number or Tray Number Here
                      </InputLabel>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="orderTrayNumber"
                        placeholder={
                          UpdateStatusConstants.PLACEHOLDER.ORDER_TRAY_NUMBER
                        }
                        name="orderTrayNumber"
                        type="text"
                        onFocus={(e) => {
                          let _formValues = { ...formValues };
                          // TODO: hide this functionality for now
                          // if (formValues?.storeNumber?.value?.length === 0) {
                          //   _formValues = {
                          //     ..._formValues,
                          //     storeNumber: {
                          //       value: '',
                          //       error: true,
                          //       errorMessage: UpdateStatusConstants.ERROR.STORE_NUMBER,
                          //     },
                          //   };
                          // }
                          if (formValues.orderStatusId.value === 0) {
                            _formValues = {
                              ..._formValues,
                              orderStatusId: {
                                value: 0,
                                error: true,
                                errorMessage:
                                  UpdateStatusConstants.ERROR.ORDER_STATUS_ID,
                              },
                            };
                          }
                          setFormValues(_formValues);
                        }}
                        className={style.textInput}
                        value={formValues?.orderTrayNumber?.value}
                        onChange={
                          formValues?.orderStatusId?.error === false
                            ? handleChange
                            : () => {}
                        }
                        data-testid="scan-order"
                        error={formValues?.orderTrayNumber?.error}
                        helperText={
                          formValues.orderTrayNumber?.error &&
                          formValues.orderTrayNumber?.errorMessage
                        }
                        multiline
                        maxRows={2}
                      />
                    </div>
                  </Grid>
                  <Grid item xs={6} lg={6}>
                    <div className={style.formFieldContainer}>
                      <InputLabel className={style.inputLabel} htmlFor="remark">
                        Remark *
                      </InputLabel>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="remark"
                        placeholder={UpdateStatusConstants.PLACEHOLDER.REMARK}
                        name="remark"
                        type="text"
                        multiline
                        maxRows={2}
                        className={style.textInput}
                        value={formValues.remark?.value}
                        onChange={handleChange}
                        data-testid="remark"
                        error={formValues.remark?.error}
                        helperText={
                          formValues.remark?.error &&
                          formValues.remark?.errorMessage
                        }
                      />
                    </div>
                  </Grid>

                  <Grid item xs={6} lg={6} className={style.marginGrid}>
                    <div className={style.formFieldContainer}>
                      <Box>
                        <MultiSelect
                          label={
                            <InputLabel
                              className={style.inputRoleLabel}
                              htmlFor="OrderNumberLabel"
                            >
                              Order Numbers Selected
                            </InputLabel>
                          }
                          changeHandler={handleChangeMultiselectDropDown}
                          list={orderNumberSelectOptions}
                          keyName={"orderNumbers"}
                          value={orderNumberSelectData}
                          placeHolderText={
                            UpdateStatusConstants.PLACEHOLDER.ORDER_NUMBER
                          }
                          open={false}
                          isTextValueDisabled={true}
                        />
                      </Box>
                    </div>
                  </Grid>
                  <Grid item xs={6} lg={6} className={style.marginGrid}>
                    <div className={style.formFieldContainer}>
                      <Box>
                        <MultiSelect
                          label={
                            <InputLabel
                              className={style.inputRoleLabel}
                              htmlFor="TrayNumberLabel"
                            >
                              Tray Numbers Selected
                            </InputLabel>
                          }
                          changeHandler={handleChangeMultiselectDropDown}
                          list={traySelectOptions}
                          keyName={"trayNumbers"}
                          value={traySelectData}
                          placeHolderText={
                            UpdateStatusConstants.PLACEHOLDER.TRAY_NUMBER
                          }
                          open={false}
                          isTextValueDisabled={true}
                        />
                      </Box>
                    </div>
                  </Grid>
                  <Grid item xs={6} lg={6}>
                    <div className={style.formFieldContainer}>
                      <Box className={style.itemScanned}>
                        Item Scanned:{" "}
                        {orderNumberSelectData?.length !== 0 ||
                        traySelectData?.length !== 0
                          ? orderNumberSelectData?.length +
                            traySelectData?.length
                          : 0}
                      </Box>
                    </div>
                  </Grid>
                </Grid>
              </Box>
              <ModalActionButton
                dataTestid="add-user-role-submit-button"
                actionName="Save"
              />
              {getValidateOrderTrayData?.length > 0 ? (
                <div className="iris_table">
                  <TableContainer sx={{ overflow: "auto", marginTop: "3rem" }}>
                    <Table sx={{ minWidth: 500 }}>
                      <TableHead>
                        <TableRow>
                          {UpdateStatusTableOrderNumberTrayHeader.map(
                            (header, index) => (
                              <TableCell
                                key={index}
                                className="tableHeadContent"
                              >
                                <div className="textIconWrapper">
                                  <span className="tableHeadText">
                                    {header.name}
                                  </span>
                                </div>
                              </TableCell>
                            )
                          )}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {getValidateOrderTrayData?.length !== 0 ? (
                          getValidateOrderTrayData?.map((row, index) => {
                            return (
                              <TableRow
                                key={index}
                                data-testid="user-setup-user-table-rows"
                                className={row?.IsValid ? "" : style.falseCls}
                              >
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-first-name`}
                                >
                                  {row?.OrderNumber === null
                                    ? "N/A"
                                    : row?.OrderNumber}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-last-name`}
                                >
                                  {row?.TrayNumber === null
                                    ? "N/A"
                                    : row?.TrayNumber}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-email`}
                                >
                                  {row?.IsValid ? "True" : "False"}
                                </TableCell>

                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-user-type`}
                                >
                                  {row?.Reason}
                                </TableCell>
                              </TableRow>
                            );
                          })
                        ) : (
                          <TableRow
                            sx={{
                              "&:last-child td, &:last-child th": { border: 0 },
                            }}
                          >
                            <TableCell colSpan={4}>
                              {" "}
                              <LoadingScreen screenType={NO_RECORD_FOUND} />
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              ) : null}
              {getBatchId !== "" ? (
                <div>
                  <div className={style.headingLeft}>
                    <div
                      className={style.reloadIcon}
                      onClick={() => getUpdateStatusGridData(getBatchId)}
                    >
                      <IconSVG
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="#7B7E7B"
                        name="refresh_button"
                      />
                    </div>
                  </div>
                  <div className="iris_table">
                    <TableContainer
                      sx={{ overflow: "auto", marginTop: "3rem" }}
                    >
                      <Table sx={{ minWidth: 500 }}>
                        <TableHead>
                          <TableRow>
                            {UpdateStatusTableHeader.map((header, index) => (
                              <TableCell
                                key={index}
                                className="tableHeadContent"
                              >
                                <div className="textIconWrapper">
                                  {header.isSort ? (
                                    <div
                                      data-testid={`sort-button-${header.id}`}
                                      className="tableHeadIcons"
                                      onClick={() =>
                                        handleSort(
                                          header.id as keyof UserStatusTableHeaderDTO
                                        )
                                      }
                                    >
                                      <TableSortLabel
                                        active={orderBy === header.id}
                                        direction={
                                          orderBy === header.id ? order : "asc"
                                        }
                                      >
                                        <span className="tableHeadText">
                                          {header.name}
                                        </span>
                                      </TableSortLabel>
                                    </div>
                                  ) : (
                                    <span className="tableHeadText">
                                      {header.name}
                                    </span>
                                  )}
                                  {header.isFilter ? (
                                    <div
                                      className="tableHeadIcons"
                                      data-testid="filter-click"
                                      onClick={(e) =>
                                        methods.handleFilterClick(
                                          e,
                                          header,
                                          index
                                        )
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
                          {getTableData.length !== 0 ? (
                            getTableData?.map((row, index) => {
                              return (
                                <TableRow
                                  key={index}
                                  data-testid="user-setup-user-table-rows"
                                  className={
                                    row?.IsSuccess === false
                                      ? style.falseCls
                                      : ""
                                  }
                                >
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-first-name`}
                                  >
                                    {row?.OrderNumber}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-first-name`}
                                  >
                                    {row?.ActualInput}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-first-name`}
                                  >
                                    {row?.BatchStatus}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-first-name`}
                                  >
                                    {row?.OrderStatusUpdateBatchId}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-first-name`}
                                  >
                                    {row?.IsProcessed === true
                                      ? "True"
                                      : "False"}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-pay-roll-id`}
                                  >
                                    {row?.IsSuccess === true
                                      ? "True"
                                      : row.IsSuccess === false
                                      ? "False"
                                      : ""}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-user-type`}
                                  >
                                    {row?.Remark}
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-timestamp`}
                                  >
                                    {!row?.ProcessedDateTime
                                      ? "N/A"
                                      : dayjs(
                                          row?.ProcessedDateTime as string
                                        ).format("MM/DD/YYYY hh:mm:ss A")}
                                  </TableCell>
                                </TableRow>
                              );
                            })
                          ) : (
                            <TableRow
                              sx={{
                                "&:last-child td, &:last-child th": {
                                  border: 0,
                                },
                              }}
                            >
                              <TableCell colSpan={6}>No Record Found</TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <CustomTablePagination
                      dataCount={dataRowCount}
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
                  </div>
                </div>
              ) : null}
            </Box>
          </Box>
        </Box>
      ) : (
        ""
      )}
      {openRetraceModal && (
        <PrimaryModal
          modalOpen={openRetraceModal}
          modalInner={
            <RetraceModal handleRetraceModalAction={handleRetraceModalAction} />
          }
          cstmStyle="retraceModal"
        />
      )}
    </>
  );
};

export default UpdateStatus;

export const ModalActionButton = (props: {
  dataTestid: string;
  actionName: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={
          props.className
            ? props.className
            : `rightAlignedActionBtn ${style.addBtn}`
        }
        data-testid={props.dataTestid}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
