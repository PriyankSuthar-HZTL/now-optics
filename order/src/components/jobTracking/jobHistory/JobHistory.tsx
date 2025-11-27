import React, { useState, useEffect } from "react";
import style from "./JobHistory.module.scss";
import dynamic from "next/dynamic";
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
  Tooltip,
  Select,
  MenuItem,
  AlertColor,
  TableSortLabel,
} from "@mui/material";
import dayjs from "dayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SingleSelect from "@/components/multiselect/SingleSelect";
import {
  EXCEL_EXPORT_MAX_BATCH_SIZE,
  JobHistoryConstant,
  JobHistoryParentTableHeader,
} from "@/constants/jobTracking.constants";
import {
  HistoryFormDTO,
  JobHistoryParentTableDTO,
  SelectOption,
} from "@/types/jobTracking.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { GetStoreDropdown } from "../../../../../host/src/service/common.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  INPUT_MASK,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  isAlphaNumeric,
  isNumeric,
  orderNumberRegex,
} from "@root/host/src/constants/common.constants";
import { isMobileNumberValidRegex } from "../../../../../host/src/constants/common.constants";
import {
  GetJobTrackingParentTableApi,
  GetOrderStatusApi,
  GetdistributionCenterApi,
} from "@/service/jobTracking.service";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import OrderStatusTableModal from "./OrderStatusTableModal";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useRouter } from "next/router";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import ExcelJS from "exceljs";
import exportExcelIcon from "@root/assets/Images/icons/exportExcelIcon.svg";
import Image from "next/image";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
import PrintJobSheets from "./PrintJobSheets";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const JobSheet = dynamic(() => import("patient/JobSheet"), {
  ssr: false,
}) as React.FunctionComponent<any>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
const JobHistory = () => {
  const { showSnackBar } = useSnackBar();
  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [storeSelectData, setStoreSelectData] = useState<SelectOption>();
  const [orderNumberForStatus, setOrderNumberForStatus] = useState<string>("");
  const [getStoreText, setStoreText] = useState<string>("");
  const [getloading, setLoading] = useState<boolean>(false);
  const [getDistributionCenter, setDistributionCenter] = useState<
    SelectOption[]
  >([]);
  const [getCurrentOrderStatus, setCurrentOrderStatus] = useState<
    SelectOption[]
  >([]);
  const [getTableData, setTableData] = useState<JobHistoryParentTableDTO[]>([]);
  const [getModalOpen, setModalOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string>("");
  const [orderId, setOrderId] = useState<number>(0);
  const [storeNumberJS, setStoreNumberJS] = useState<string>("");
  const [orderType, setOrderType] = useState<string>("");
  const [orderDate, setOrderDate] = useState<string>("");
  const [isPrintJobSheet, setIsPrintJobSheet] = useState<boolean>(false);

  const router = useRouter();
  useEffect(() => {
    GetdistributionCenterApi()
      .then((res) => {
        const centres: SelectOption[] = res.data.Result;
        var collator = new Intl.Collator([], { numeric: true });
        centres.sort((a, b) => collator.compare(a.Code, b.Code));
        setDistributionCenter(centres);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    GetOrderStatusApi()
      .then((res) => {
        setCurrentOrderStatus(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, []);

  const [formValues, setFormValues] = React.useState<HistoryFormDTO>({
    orderNumber: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.ORDER_NUMBER,
    },
    phoneNumber: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.PHONE_NUMBER,
    },
    storeNumber: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.STORE_NUMBER,
    },
    distributionCenter: {
      value: "0",
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.DISTRIBUTION_CENTER,
    },
    bin: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.BIN,
    },
    patientId: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.PATIENT_ID,
    },
    currentOrderStatus: {
      value: "0",
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.CURRENT_ORDER_STATUS,
    },
    fromOrderDate: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.FROM_ORDER_DATE,
    },
    toOrderDate: {
      value: null,
      error: false,
      errorMessage: JobHistoryConstant.ERROR_MESSAGE.TO_ORDER_DATE,
    },
  });
  const [dataRowCount, setDataDataRowCount] = useState<number>(0);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(15);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("OrderDate");

  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(JobHistoryParentTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleSort = (fieldKey: keyof JobHistoryParentTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const {
    value: maskedMobileNumber,
    ref: maskedMobileNumberRef,
    setValue,
  } = useMaskInput(
    INPUT_MASK.MOBILE_NUMBER,
    formValues.phoneNumber?.value! || "",
    (unmaskedValue) => {
      setFormValues({
        ...formValues,
        phoneNumber: {
          ...formValues.phoneNumber,
          value: unmaskedValue,
          error: false,
        },
      });
    }
  );

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    handleGetJobTrackingParentTableApi(0);
    setPage(0);
  };
  const handleGetJobTrackingParentTableApi = async (
    _page = 0,
    isDataForExcel = false
  ) => {
    const params = isDataForExcel
      ? tableQueryParams(_page, EXCEL_EXPORT_MAX_BATCH_SIZE, order, orderBy)
      : tableQueryParams(_page, rowsPerPage, order, orderBy);
    let _distributionCenter = formValues.distributionCenter.value?.toString();
    let _currentOrderStatus = formValues.currentOrderStatus.value?.toString();
    if (formValues.distributionCenter.value === "0") {
      _distributionCenter = "";
    }
    if (formValues.currentOrderStatus.value === "0") {
      _currentOrderStatus = "";
    }
    const searchValue: any = {
      storeNumber: formValues.storeNumber.value?.toString() || "",
      dcNumber: _distributionCenter,
      orderNumber: formValues.orderNumber.value?.toString() || "",
      patientId:
        Number(formValues.patientId.value) === 0
          ? ""
          : Number(formValues.patientId.value),
      orderStatusCodeId: _currentOrderStatus,
      bin: formValues.bin.value?.toString() || "",
      fromOrderDate: formValues.fromOrderDate.value?.toString() || "",
      toOrderDate: formValues.toOrderDate.value?.toString() || "",
      phoneNumber: formValues.phoneNumber.value?.toString() || "",
    };
    // dayjs(row?.TimeStamp as string).format('MM/DD/YYYY hh:mm:ss A')}
    let _isvalid = false;
    let _isEmpty = true;
    if (
      formValues.fromOrderDate.error ||
      formValues.toOrderDate.error ||
      formValues.phoneNumber.error ||
      formValues.orderNumber.error ||
      formValues.bin.error ||
      formValues.patientId.error ||
      formValues.currentOrderStatus.error ||
      formValues.distributionCenter.error ||
      formValues.storeNumber.error
    ) {
      _isvalid = true;
    }

    if (
      searchValue?.storeNumber !== "" ||
      searchValue?.dcNumber !== "0" ||
      searchValue?.orderNumber !== "" ||
      searchValue?.patientId !== 0 ||
      searchValue?.orderStatusCodeId !== "0" ||
      searchValue?.bin !== "" ||
      searchValue?.fromOrderDate !== "" ||
      searchValue?.toOrderDate !== "" ||
      searchValue?.phoneNumber !== ""
    ) {
      _isEmpty = false;
    }
    if (_isvalid === false && _isEmpty === false) {
      if (isDataForExcel) {
        const { data } = await GetJobTrackingParentTableApi(
          searchValue,
          params,
          filters || ""
        );
        const res = data?.Result;
        return res;
      } else {
        GetJobTrackingParentTableApi(searchValue, params, filters || "")
          .then((res) => {
            const data = res?.data?.Result;
            setTableData(data?.Results);
            setDataDataRowCount(data?.RowCount);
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
    }
    if (_isEmpty) {
      showSnackBar(
        JobHistoryConstant.ERROR_MESSAGE.FILL_ATLEAST_ONE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getJobTrackingParentTableApiDebounced = useDebounceFunction(() => {
    const searchValue: any = {
      storeNumber: formValues.storeNumber.value?.toString() || "",
      dcNumber: formValues.distributionCenter.value?.toString() || "",
      orderNumber: formValues.orderNumber.value?.toString() || "",
      patientId: Number(formValues.patientId.value),
      orderStatusCodeId: formValues.currentOrderStatus.value?.toString() || "",
      bin: formValues.bin.value?.toString() || "",
      fromOrderDate: formValues.fromOrderDate.value?.toString() || "",
      toOrderDate: formValues.toOrderDate.value?.toString() || "",
      phoneNumber: formValues.phoneNumber.value?.toString() || "",
    };
    if (
      searchValue?.storeNumber !== "" ||
      searchValue?.dcNumber !== "0" ||
      searchValue?.orderNumber !== "" ||
      searchValue?.patientId !== 0 ||
      searchValue?.orderStatusCodeId !== "0" ||
      searchValue?.bin !== "" ||
      searchValue?.fromOrderDate !== "" ||
      searchValue?.toOrderDate !== "" ||
      searchValue?.phoneNumber !== ""
    ) {
      handleGetJobTrackingParentTableApi(page);
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getJobTrackingParentTableApiDebounced();
  }, [page, rowsPerPage, order, orderBy, filters, isReload]);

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
            value: newValue?.Code.toString() || "",
            error: false,
            errorMessage: JobHistoryConstant.ERROR_MESSAGE.STORE_NUMBER,
          },
        });
        break;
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
  const setFormvaluesDataHandler = (
    value: string | null,
    keyName: string = ""
  ) => {
    if (keyName !== "") {
      switch (keyName) {
        case "phoneNumber":
          if (
            !isMobileNumberValidRegex.test(value as string) ||
            value == "e" ||
            value == "E" ||
            value == "." ||
            value == "-"
          ) {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: true,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_PHONE_NUMBER,
              },
            });
          } else {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: false,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_PHONE_NUMBER,
              },
            });
          }
          break;
          let value_: any = value !== undefined ? value?.toString() : "";
          if (!isNumeric.test(value as string) || value_.length > 6) {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: true,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_TRAY_NUMBER,
              },
            });
          } else {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: false,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_TRAY_NUMBER,
              },
            });
          }
          break;
        case "orderNumber":
          if (!orderNumberRegex.test(value as string)) {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: true,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_ORDER_NUMBER,
              },
            });
          } else {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: false,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_ORDER_NUMBER,
              },
            });
          }
          break;
        case "bin":
          if (!isAlphaNumeric.test(value as string)) {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: true,
                errorMessage: JobHistoryConstant.ERROR_MESSAGE.INVALID_BIN,
              },
            });
          } else {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: false,
                errorMessage: JobHistoryConstant.ERROR_MESSAGE.INVALID_BIN,
              },
            });
          }
          break;
        case "patientId":
          if (!isNumeric.test(value as string)) {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: true,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_PATIENT_ID,
              },
            });
          } else {
            setFormValues({
              ...formValues,
              [keyName]: {
                ...formValues[keyName as keyof typeof formValues],
                value,
                error: false,
                errorMessage:
                  JobHistoryConstant.ERROR_MESSAGE.INVALID_PATIENT_ID,
              },
            });
          }
          break;
        default:
          let _formValues: HistoryFormDTO = { ...formValues };
          _formValues[keyName as keyof typeof formValues].value = value;
          setFormValues(_formValues);
          break;
      }
      if (value === "") {
        let _formValues: HistoryFormDTO = { ...formValues };
        _formValues[keyName as keyof typeof formValues].value = value;
        _formValues[keyName as keyof typeof formValues].error = false;
        setFormValues(_formValues);
      }
    }
  };
  const modalHandler = (key: string, row: JobHistoryParentTableDTO) => {
    switch (key) {
      case "all-row":
        setModalOpen(true);
        setOrderId(row?.OrderId);
        setOrderNumber("");
        setOrderNumberForStatus(row?.OrderNumber);
        break;
      case "patient-name":
        setModalOpen(false);
        setOrderId(0);
        let _orderType = "";
        switch (row?.OrderType) {
          case "Contact Lens":
          case "CL":
            _orderType = "Contact Lens";
            break;
          case "Spectacle":
          case "SP":
            _orderType = "Spectacle";
            break;
          case "OTC":
          case "OC":
            _orderType = "OTC";
            break;
          default:
            _orderType = row?.OrderType;
            break;
        }
        setOrderType(_orderType);
        setOrderDate(row?.OrderDate);
        setStoreNumberJS(row?.StoreNumber);
        setOrderNumber(row?.OrderNumber);
        break;
      case "patient-id":
        window.open(`/patient/${row?.PatientId}`, "_blank");
        break;
    }
  };

  const dataToExcel = (rows: any[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet 1");
    worksheet.columns = [
      ...JobHistoryParentTableHeader.map((column) => {
        return { header: column.name, key: column.id };
      }),
    ];
    rows.forEach((row: any) => {
      worksheet.addRow(row);
    });

    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "JobHistory";
      a.click();
      URL.revokeObjectURL(url);
    });
    showSnackBar(
      "File Exported Successfully",
      SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
    );
  };

  const exportToExcel = async () => {
    const rows: any[] = [];

    Promise.all(
      [...new Array(Math.ceil(dataRowCount / EXCEL_EXPORT_MAX_BATCH_SIZE))].map(
        (_, idx) => {
          return handleGetJobTrackingParentTableApi(idx, true);
        }
      )
    )
      .then((res) => {
        res.forEach((d: any) => {
          const fetchedRows = d?.Results?.map(
            (row: JobHistoryParentTableDTO) => {
              return {
                OrderNumber: row.OrderNumber,
                StoreNumber: row.StoreNumber,
                PatientId: row.PatientId,
                PatientName: row.PatientName,
                AssignedDc: row.AssignedDc,
                TrayNumber: row.TrayNumber,
                OrderDate: row.OrderDate,
                CurrentOrderStatusTimeStamp: row.CurrentOrderStatusTimeStamp,
                Bin: row.Bin,
                FrameSource: row.FrameSource,
                CurrentStatus: row.CurrentStatus,
                LensLabToCDCTrackingNo: row.LensLabToCDCTrackingNo,
                CDCOutboundTrackingNo: row.CDCOutboundTrackingNo,
                NonLensLabToCDCTrackingNo: row.NonLensLabToCDCTrackingNo,

              };
            }
          );
          rows.push(...fetchedRows);
        });
        dataToExcel(rows);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "OrderDate" ||
      rowsPerPage !== 15 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("OrderDate");
      setRowsPerPage(15);
      setPage(0);
    } else {
      getJobTrackingParentTableApiDebounced();
    }
  };

  return (
    <Box className={style.addUpdateStatusModalWrapper}>
      <Box className="cardSection">
        <div className={style.header}>
          {" "}
          <div className={style.headingLeft}>
            <Typography className="iris_table_heading">
              Job History{" "}
              <Button
                className={`${style.reloadButton} reloadButton`}
                onClick={handleReload}
                data-testid="reload-button"
                aria-labelledby="refresh_button"
              >
                <IconSVG
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="#7B7E7B"
                  name="refresh_button"
                />
              </Button>
            </Typography>
          </div>
          <div className={style.headingRight}>
            <Button 
              onClick={()=> setIsPrintJobSheet(true)}
              className={style.rxLogsBtn}
            >
              Print Job Sheets
            </Button>
            <Button
              className={style.rxLogsBtn}
              onClick={() =>
                router.push(
                  "/operations/operation-command-center/rxi-log?referer=job-history",
                  "/operations/operation-command-center/rxi-log"
                )
              }
            >
              RXI Logs
            </Button>
          </div>
        </div>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          data-testid="add-user-role-form"
        >
          <Box style={{ display: "flex", gap: "20px" }}>
            <Box className={style.formGroup}>
              <Grid container spacing={0}>
                <Grid item xs={4} lg={3}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="orderNumberLabel"
                    >
                      Order Number
                    </InputLabel>
                    <TextField
                      className={style.textInput}
                      id="orderNumber"
                      name="order"
                      type="text"
                      data-testid="order-number"
                      size="small"
                      value={formValues.orderNumber.value}
                      onChange={(e) =>
                        setFormvaluesDataHandler(e.target.value, "orderNumber")
                      }
                      error={Boolean(formValues.orderNumber.error)}
                      helperText={
                        formValues.orderNumber.error &&
                        formValues.orderNumber.errorMessage
                      }
                      placeholder={JobHistoryConstant.PLACEHOLDER.ORDER_NUMBER}
                    />
                  </div>
                </Grid>
                <Grid item xs={4} lg={3}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="phoneNumberLabel"
                    >
                      Phone Number
                    </InputLabel>
                    <TextField
                      className={style.textInput}
                      id="PhoneNumber"
                      name="Phone"
                      type="text"
                      data-testid="Phone-number"
                      size="small"
                      value={maskedMobileNumber}
                      inputRef={maskedMobileNumberRef}
                      placeholder={JobHistoryConstant.PLACEHOLDER.PHONE_NUMBER}
                      error={Boolean(formValues.phoneNumber.error)}
                      inputProps={{
                        maxLength: 14,
                        pattern: "[0-9]*",
                        inputMode: "numeric",
                      }}
                      helperText={
                        formValues.phoneNumber.error &&
                        formValues.phoneNumber.errorMessage
                      }
                    />
                  </div>
                </Grid>
                <Grid item xs={4} lg={3}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="patientIdLabel"
                    >
                      Patient Id
                    </InputLabel>
                    <TextField
                      className={style.textInput}
                      id="patient-id"
                      name="patient"
                      type="text"
                      data-testid="patient-test-id"
                      size="small"
                      value={formValues.patientId.value}
                      onChange={(e) =>
                        setFormvaluesDataHandler(
                          e.target.value.replace(/\D/g, ""),
                          "patientId"
                        )
                      }
                      error={Boolean(formValues.patientId.error)}
                      inputProps={{
                        maxLength: 100,
                        pattern: "[0-9]*",
                      }}
                      helperText={
                        formValues.patientId.error &&
                        formValues.patientId.errorMessage
                      }
                      placeholder={JobHistoryConstant.PLACEHOLDER.PATIENT_ID}
                    />
                  </div>
                </Grid>
                <Grid item xs={4} lg={3}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="distributionCenter"
                    >
                      Current Order Status
                    </InputLabel>
                    <Select
                      labelId="CurrentOrderStatus"
                      id="CurrentOrderStatusID"
                      name="CurrentOrderStatusName"
                      className={style.selectInput}
                      style={{ paddingTop: "2px", paddingBottom: "2px" }}
                      data-testid="CurrentOrderStatusid"
                      displayEmpty
                      size="small"
                      onChange={(e) =>
                        setFormvaluesDataHandler(
                          e.target.value,
                          "currentOrderStatus"
                        )
                      }
                      value={formValues.currentOrderStatus.value}
                      placeholder={
                        JobHistoryConstant.PLACEHOLDER.CURRENT_ORDER_STATUS
                      }
                    >
                      <MenuItem
                        value="0"
                        key="0"
                        classes={{
                          root: style.selectListItem,
                        }}
                        disabled
                      >
                        {" "}
                        {
                          JobHistoryConstant.PLACEHOLDER.CURRENT_ORDER_STATUS
                        }{" "}
                      </MenuItem>
                      {getCurrentOrderStatus?.map((option: SelectOption) => {
                        return (
                          <MenuItem
                            value={option.Id}
                            key={option.Id}
                            classes={{
                              root: style.selectListItem,
                            }}
                          >
                            {option.Description}
                          </MenuItem>
                        );
                      })}
                    </Select>
                    {/* {formValuesError.userTypeId.error && (
                                  <FormHelperText className={style.errorHelperText}>
                                    {formValuesError.userTypeId.errorMessage}
                                  </FormHelperText>
                                )} */}
                  </div>
                </Grid>
              </Grid>
              <Grid container spacing={0}>
                <Grid item xs={4} lg={3}>
                  <div className={style.formFieldContainer}>
                    <InputLabel className={style.inputLabel} htmlFor="binLabel">
                      Bin
                    </InputLabel>
                    <TextField
                      className={style.textInput}
                      id="bin-id"
                      name="bin"
                      type="text"
                      data-testid="bin-test-id"
                      size="small"
                      value={formValues.bin.value}
                      onChange={(e) =>
                        setFormvaluesDataHandler(e.target.value, "bin")
                      }
                      error={Boolean(formValues.bin.error)}
                      inputProps={{
                        maxLength: 100,
                      }}
                      helperText={
                        formValues.bin.error && formValues.bin.errorMessage
                      }
                      placeholder={JobHistoryConstant.PLACEHOLDER.BIN}
                    />
                  </div>
                </Grid>
                <Grid item xs={6} lg={2.5}>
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
                        JobHistoryConstant.PLACEHOLDER.STORE_NUMBER
                      }
                      // err={formValues.storeNumber}
                    />
                  </div>
                </Grid>
                <Grid item xs={6} lg={2.5}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="distributionCenterLabel"
                    >
                      Distribution Center
                    </InputLabel>
                    <Select
                      labelId="distributionCenter"
                      id="distributionCenterID"
                      name="distributionCenterName"
                      className={style.selectInput}
                      data-testid="distributionCenterid"
                      displayEmpty
                      size="small"
                      onChange={(e) =>
                        setFormvaluesDataHandler(
                          e.target.value,
                          "distributionCenter"
                        )
                      }
                      value={formValues.distributionCenter.value}
                      // error={formValuesError.userTypeId.error}
                      placeholder={
                        JobHistoryConstant.PLACEHOLDER.DISTRIBUTION_CENTER
                      }
                    >
                      <MenuItem
                        value="0"
                        key="0"
                        classes={{
                          root: style.selectListItem,
                        }}
                        disabled
                      >
                        {" "}
                        {
                          JobHistoryConstant.PLACEHOLDER.DISTRIBUTION_CENTER
                        }{" "}
                      </MenuItem>
                      {getDistributionCenter?.map((option: SelectOption) => {
                        return (
                          <MenuItem
                            classes={{
                              root: style.selectListItem,
                            }}
                            value={option.Code}
                            key={option.Code}
                          >
                            {option.Code}
                          </MenuItem>
                        );
                      })}
                    </Select>
                    {/* {formValuesError.userTypeId.error && (
                                  <FormHelperText className={style.errorHelperText}>
                                    {formValuesError.userTypeId.errorMessage}
                                  </FormHelperText>
                                )} */}
                  </div>
                </Grid>
                <Grid item xs={4} md={2} className={style.datePicker}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="fromOrderDate"
                  >
                    From Order Date
                  </InputLabel>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                      maxDate={
                        formValues.toOrderDate.value === null
                          ? dayjs()
                          : dayjs(formValues.toOrderDate.value)
                      }
                      className={`${style.textInput} `}
                      value={formValues.fromOrderDate.value}
                      onChange={(newValue) => {
                        const _isvalid = dayjs(newValue).isValid();
                        let _errMsg =
                          JobHistoryConstant.ERROR_MESSAGE.FROM_ORDER_DATE;
                        if (!_isvalid) {
                          _errMsg =
                            JobHistoryConstant.ERROR_MESSAGE
                              .INVALID_FROM_ORDER_DATE;
                        }
                        setFormValues({
                          ...formValues,
                          fromOrderDate: {
                            value: newValue,
                            error: !_isvalid,
                            errorMessage: _errMsg,
                          },
                        });
                      }}
                      slotProps={{
                        textField: {
                          size: "small",
                          inputProps: {
                            "data-testid": "fromOrderDateTestid",
                          },
                          error: formValues.fromOrderDate.error,
                          helperText:
                            formValues.fromOrderDate.error &&
                            formValues.fromOrderDate.errorMessage,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={4} md={2} className={style.datePicker}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="toOrderDate"
                  >
                    To Order Date
                  </InputLabel>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                      minDate={dayjs(formValues.fromOrderDate.value)}
                      maxDate={dayjs(formValues.fromOrderDate.value).subtract(
                        dayjs(formValues.fromOrderDate.value).diff(
                          dayjs(),
                          "day"
                        ),
                        "day"
                      )}
                      className={`${style.textInput} `}
                      value={formValues.toOrderDate.value}
                      onChange={(newValue) => {
                        const _isvalid = dayjs(newValue).isValid();
                        let _errMsg =
                          JobHistoryConstant.ERROR_MESSAGE.TO_ORDER_DATE;
                        if (!_isvalid) {
                          _errMsg =
                            JobHistoryConstant.ERROR_MESSAGE
                              .INVALID_TO_ORDER_DATE;
                        }
                        setFormValues({
                          ...formValues,
                          toOrderDate: {
                            value: newValue,
                            error: !_isvalid,
                            errorMessage: formValues.toOrderDate.errorMessage,
                          },
                        });
                      }}
                      slotProps={{
                        textField: {
                          size: "small",
                          inputProps: {
                            "data-testid": "toOrderDateTestid",
                          },
                          error: formValues.toOrderDate.error,
                          helperText:
                            formValues.toOrderDate.error &&
                            formValues.toOrderDate.errorMessage,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
            </Box>
            <Box style={{ paddingTop: "22px" }}>
              <Box>
                <div
                  className={`${style.formFieldContainer} ${style.paddingTop}`}
                >
                  <ModalActionButton
                    dataTestid="add-user-role-submit-button"
                    actionName="Search"
                  />
                </div>
              </Box>
              <Box>
                <div
                  className={`${style.formFieldContainer} ${style.paddingTop}`}
                >
                  <Button
                    type="reset"
                    fullWidth
                    variant="contained"
                    className={style.resetBtn}
                    data-testid={"reset-button"}
                    onClick={() => {
                      setFormValues({
                        orderNumber: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.ORDER_NUMBER,
                        },
                        phoneNumber: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.PHONE_NUMBER,
                        },
                        storeNumber: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.STORE_NUMBER,
                        },
                        distributionCenter: {
                          value: "0",
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE
                              .DISTRIBUTION_CENTER,
                        },
                        bin: {
                          value: null,
                          error: false,
                          errorMessage: JobHistoryConstant.ERROR_MESSAGE.BIN,
                        },
                        patientId: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.PATIENT_ID,
                        },
                        currentOrderStatus: {
                          value: "0",
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE
                              .CURRENT_ORDER_STATUS,
                        },
                        fromOrderDate: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.FROM_ORDER_DATE,
                        },
                        toOrderDate: {
                          value: null,
                          error: false,
                          errorMessage:
                            JobHistoryConstant.ERROR_MESSAGE.TO_ORDER_DATE,
                        },
                      });
                      setStoreSelectData(undefined);
                      setStoreText("");
                      setStoreOptions([]);
                      setValue("");
                      setTableData([]);
                      setDataDataRowCount(0);
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </Box>
            </Box>
          </Box>

          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto", marginTop: "3rem" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {JobHistoryParentTableHeader.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              data-testid={`sort-button-${header.id}`}
                              className="tableHeadIcons"
                              onClick={() =>
                                handleSort(
                                  header.id as keyof JobHistoryParentTableDTO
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
                            <span className="tableHeadText">{header.name}</span>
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
                  {getTableData.length !== 0 ? (
                    getTableData?.map((row, index) => {
                      return (
                        <TableRow
                          key={index}
                          data-testid="user-setup-user-table-rows"
                          className={`${style.pointer} ${style.hoverCls}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            modalHandler("all-row", row);
                          }}
                        >
                          <TableCell
                            onClick={(e) => {
                              e.stopPropagation();
                              modalHandler("patient-name", row);
                            }}
                            className="tableRowContent"
                            data-testid={`table-cell-order-number`}
                          >
                            <span className={style.patientName}>
                              {row?.OrderNumber}
                            </span>
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-store-number`}
                          >
                            {row?.StoreNumber}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-patient-id`}
                          >
                            {row?.PatientId}
                          </TableCell>
                          <TableCell
                            onClick={(e) => {
                              e.stopPropagation();
                              modalHandler("patient-id", row);
                            }}
                            className="tableRowContent pointer"
                            data-testid={`table-cell-patient-name`}
                          >
                            <span className={style.patientName}>
                              {row?.PatientName}
                            </span>
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-dc`}
                          >
                            {row?.AssignedDc}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-tray-number`}
                          >
                            {row?.TrayNumber}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-order-datetime`}
                          >
                            {dayjs(row?.OrderDate as string).format(
                              "MM/DD/YYYY hh:mm:ss A"
                            )}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-order-datetime`}
                          >
                            {dayjs(
                              row?.CurrentOrderStatusTimeStamp as string
                            ).format("MM/DD/YYYY hh:mm:ss A")}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-bin`}
                          >
                            {row?.Bin}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-FrameSource`}
                          >
                            {row?.FrameSource}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-CurrentStatus`}
                          >
                            {row?.CurrentStatus}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-TrackingInfo`}
                          >
                            {row?.LensLabToCDCTrackingNo}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-TrackingInfo`}
                          >
                            {row?.NonLensLabToCDCTrackingNo}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-TrackingInfo`}
                          >
                            {row?.CDCOutboundTrackingNo}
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
                      <TableCell colSpan={6}>
                        <LoadingScreen screenType={NO_RECORD_FOUND} />
                      </TableCell>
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
            <Box className={style.excelButtonContainer}>
              {dataRowCount !== 0 && (
                <Tooltip title={"Export to excel"} arrow>
                  <Button
                    variant="contained"
                    className={style.exportExcelButton}
                    onClick={exportToExcel}
                  >
                    <Image
                      src={exportExcelIcon}
                      height={30}
                      width={30}
                      alt="export-to-excel"
                    />
                  </Button>
                </Tooltip>
              )}
            </Box>
          </div>

          {orderId !== 0 && (
            <PrimaryModal
              modalOpen={getModalOpen}
              setModalOpen={setModalOpen}
              modalInner={
                <OrderStatusTableModal
                  setModalOpen={setModalOpen}
                  // orderId={'38'}
                  orderId={orderId.toString()}
                  setOrderId={setOrderId}
                  orderNumber={orderNumberForStatus}
                />
              }
              cstmStyle={"addJobHubRuleModal"}
            />
          )}
          {orderNumber && (
            <div data-testid="job-sheet-container">
              <JobSheet
                id={orderNumber}
                // id={'2002011'}
                handleCloseJobSheet={() => {
                  setOrderNumber("");
                  setOrderType("");
                  setStoreNumberJS("");
                  setOrderDate("");
                }}
                storeNumber={storeNumberJS}
                orderType={orderType}
                processedDate={orderDate}
                orderNumber={orderNumber}
              />
            </div>
          )}
          {isPrintJobSheet &&  (
            <PrimaryModal
              modalOpen={isPrintJobSheet}
              modalInner={
                <PrintJobSheets 
                setModalClose={setIsPrintJobSheet}
                />
              }
              cstmStyle={"printAllJobSheetFormModal"}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default JobHistory;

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
        className={props.className ? props.className : style.addBtn}
        data-testid={props.dataTestid}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
