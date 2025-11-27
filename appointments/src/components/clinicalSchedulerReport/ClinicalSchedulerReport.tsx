import React, { useEffect, useState } from "react";
import AppointmentModal from "../common/AppointmentsModal/AppointmentModal";
import {
  ClinicalSchReportConstants,
  ClinicalSchedulerReportHeader,
} from "@/constants/clinicalSchedulerReport.constants";
import styles from "./ClinicalSchedulerReport.module.scss";
import {
  AlertColor,
  Box,
  FormHelperText,
  Grid,
  InputLabel,
} from "@mui/material";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import MultiSelect from "../common/multiselect/MultiSelect";
import CustomButton from "../common/CustomButton/CustomButton";
import { Buttontype } from "@/types/appointments.types";
import {
  ClinicalSchReportDataDTO,
  ReportDataDetailsDTO,
  ReportEmployeeDetailsDTO,
  SelectOption,
} from "@/types/doctorSchedulerSevice.types";
import dayjs, { Dayjs } from "dayjs";
import CustomDateInput from "../common/CustomDateInput/CustomDateInput";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  GetStoreList,
  getClinicalSchedulerReport,
  getConfigurationByCode,
  getEployeeListForReport,
} from "@/service/doctorScheduler.service";
import { MasterLookUpTypesConstant } from "@/constants/masterLookUpType.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ReportGridExcelExportConstants } from "@/constants/reportCountDetails.constants";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import SchedulerMultiSelect from "../common/SchedulerMulitSelect/SchedulerMultiSelect";
import ExcelJS from "exceljs";
import {
  ClinicalSchedulerReportDTO,
  CSGenerateFormDTO,
} from "@/types/appointmentsService.types";

const ClinicalSchedulerReport = ({
  open,
  setOpen,
}: ClinicalSchedulerReportDTO) => {
  const [selectedStoresData, setSelectedStoresData] = useState<SelectOption[]>(
    []
  );
  const [selectedEmployeesData, setSelectedEmployeesData] = useState<
    SelectOption[]
  >([]);
  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [employeeOptions, setEmployeeOptions] = useState<SelectOption[]>([]);
  const [noOfFutureDaysAllowed, setNoOfFutureDaysAllowed] = useState<number>(0);
  const [noOfPastDaysAllowed, setNoOfPastDaysAllowed] = useState<number>(0);
  const [storeValueText, setStoreValueText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc" | null>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("ShiftDate");
  const { showSnackBar } = useSnackBar();

  const { reset, handleSubmit, getValues, setValue, control, watch } =
    useForm<CSGenerateFormDTO>({
      mode: "all",
      defaultValues: {
        FromTime: null,
        ToTime: null,
        StoreIds: [],
        UsersIds: [],
      },
    });

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "stores":
        setSelectedStoresData(newValue);
        break;
      case "employees":
        setSelectedEmployeesData(newValue);
        break;
    }
  };

  //get number of past days allowed and number of future days allowed for clinical scheduler to fetch the data;
  useEffect(() => {
    Promise.all([
      getConfigurationByCode(
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_PAST_DAYRESTRICTION
      ),
      getConfigurationByCode(
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_FUTURE_DAYRESTRICTION
      ),
    ])
      .then((res: any) => {
        setNoOfPastDaysAllowed(Number(res[0]?.data?.Result));
        setNoOfFutureDaysAllowed(Number(res[1]?.data?.Result));
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //get store options;
  const updateStores = () => {
    GetStoreList(storeValueText)
      .then((resp) => {
        setStoreOptions(resp.data.Result);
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
        updateStores();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeValueText]);

  const stores = watch("StoreIds");
  useEffect(() => {
    getEployeeListForReport(stores?.length ? stores : null)
      .then((res) => {
        const options = res?.data?.Result.map(
          (item: ReportEmployeeDetailsDTO) => {
            return {
              Id: Number(item.userId),
              Code: item.FullName,
              Description: item.FullName,
            };
          }
        );
        setEmployeeOptions(options);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stores]);

  const getCycleCountReportGrid = async (data: ClinicalSchReportDataDTO) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getClinicalSchedulerReport(data, params)
      .then((res) => {
        exportToExcel(data, res.data.Result.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const dataToExcel = (rows: any[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet 1");
    worksheet.columns = [
      ...ClinicalSchedulerReportHeader.map((column) => {
        return {
          header: column.name,
          key: column.id,
          width: column.name.length + 1,
        };
      }),
    ];
    rows.forEach((row: any) => {
      delete row.Id;
      delete row.action;
      worksheet.addRow(row);
    });

    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${ReportGridExcelExportConstants.SHEET_NAME}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    });
    showSnackBar(
      ReportGridExcelExportConstants.SUCCESS.EXPORT_SUCCESS,
      SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
    );
    reset();
    setSelectedStoresData([]);
    setSelectedEmployeesData([]);
  };

  const exportToExcel = async (
    data: ClinicalSchReportDataDTO,
    rowCount: number
  ) => {
    const rows: any[] = [];

    Promise.all(
      [
        ...new Array(
          Math.ceil(rowCount / ReportGridExcelExportConstants.BATCH_SIZE)
        ),
      ].map((_, idx) => {
        const params = tableQueryParams(
          idx,
          ReportGridExcelExportConstants.BATCH_SIZE,
          order,
          orderBy
        );
        return getClinicalSchedulerReport(data, params);
      })
    )
      .then((res) => {
        res.forEach((d) => {
          const fetchedRows = d?.data?.Result?.Results?.map(
            (row: ReportDataDetailsDTO) => {
              return {
                StoreNumber: row.Store?.StoreNumber,
                DoctorName: row.DoctorName,
                ShiftDate: row.ShiftDate
                  ? `${row.ShiftDate?.substring(
                      5,
                      7
                    )}-${row.ShiftDate?.substring(
                      8,
                      10
                    )}-${row.ShiftDate?.substring(0, 4)}`
                  : "",
                FromTime: formatTimeTo12Hour(row.FromTime),
                ToTime: formatTimeTo12Hour(row.ToTime),
                BreakStartTime: formatTimeTo12Hour(row.BreakStartTime),
                BreakEndTime: formatTimeTo12Hour(row.BreakEndTime),
                DayOfWeek: row.DayOfWeek,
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
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const formatTimeTo12Hour = (timeString: string | null): string => {
    if (!timeString) return "";

    const [hours, minutes] = timeString.split(":").map(Number);

    if (isNaN(hours) || isNaN(minutes)) return "";

    return dayjs().hour(hours).minute(minutes).format("h:mm A");
  };

  const onSubmit: SubmitHandler<CSGenerateFormDTO> = async (data) => {
    const payload: ClinicalSchReportDataDTO = {
      FromTime: data.FromTime?.format(DATE_FORMAT) as string,
      ToTime: data.ToTime?.format(DATE_FORMAT) as string,
      StoreIds: data.StoreIds,
      UserIds: data.UsersIds,
    };
    await getCycleCountReportGrid(payload);
  };

  const generateReportForm = (
    <Box className={styles.cschdulerReportFormWraapper}>
      <Box component={"form"}>
        <Grid container spacing={"20px"} style={{ marginTop: "0px" }}>
          <Grid item xs={12} md={6} className={styles.multiselectContainer}>
            <Controller
              control={control}
              name="StoreIds"
              rules={{
                required: false,
              }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <Box>
                  <SchedulerMultiSelect
                    displayCode={true}
                    data-testid="store-test-id"
                    label={
                      <InputLabel
                        className={styles.multiSelectInputLabel}
                        htmlFor="stores"
                      >
                        {ClinicalSchReportConstants.LABELS.STORES}
                      </InputLabel>
                    }
                    changeHandler={(newValue) => {
                      handleChangeMultiselectDropDown(newValue, "stores");
                      onChange(newValue?.map((data: SelectOption) => data.Id));
                    }}
                    list={storeOptions}
                    keyName={"stores"}
                    value={selectedStoresData}
                    onChange={setStoreValueText}
                    placeHolderText={
                      ClinicalSchReportConstants.PLACEHOLDERS.STORES
                    }
                    err={{
                      error: errors?.StoreIds?.type == "required",
                      errorMessage: "Please select a store or district",
                    }}
                  />
                </Box>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6} className={styles.multiselectContainer}>
            <Controller
              control={control}
              name="UsersIds"
              rules={{
                required: true,
              }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <Box>
                  <MultiSelect
                    data-testid="employee-test-id"
                    label={
                      <InputLabel
                        className={styles.multiSelectInputLabel}
                        htmlFor="employees"
                      >
                        {ClinicalSchReportConstants.LABELS.EMPLOYEE_NAME}
                      </InputLabel>
                    }
                    changeHandler={(newValue) => {
                      handleChangeMultiselectDropDown(newValue, "employees");
                      onChange(newValue?.map((data: SelectOption) => data.Id));
                    }}
                    err={{
                      error: errors?.UsersIds?.type == "required",
                      errorMessage:
                        ClinicalSchReportConstants.ERRORS.EMPLOYEE_NAME,
                    }}
                    list={employeeOptions}
                    keyName={"employees"}
                    value={selectedEmployeesData}
                    placeHolderText={
                      ClinicalSchReportConstants.PLACEHOLDERS.EMPLOYEE_NAME
                    }
                  />
                </Box>
              )}
            />
          </Grid>
        </Grid>
        <Grid container spacing={"20px"} style={{ marginTop: "0px" }}>
          <Grid item xs={12} md={6} className={styles.multiselectContainer}>
            <Controller
              control={control}
              name="FromTime"
              rules={{
                required: {
                  value: true,
                  message: ClinicalSchReportConstants.ERRORS.FROM_DATE,
                },
                validate: {
                  isValid: (value, formState) =>
                    (!!value && value?.isValid()) ||
                    ClinicalSchReportConstants.ERRORS.FROM_DATE,
                  isAllowedDate: (value) =>
                    (!value?.isBefore(
                      dayjs(new Date()).add(-noOfPastDaysAllowed, "day"),
                      "date"
                    ) &&
                      !value?.isAfter(
                        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
                        "date"
                      )) ||
                    `Please select a date between ${dayjs(new Date())
                      .add(-noOfPastDaysAllowed, "day")
                      .format(DATE_FORMAT)} to ${dayjs(new Date())
                      .add(noOfFutureDaysAllowed, "day")
                      .format(DATE_FORMAT)}`,
                  isAfterToDate: (value, formValues: CSGenerateFormDTO) =>
                    !value?.isAfter(formValues.ToTime, "date") ||
                    "From Date can't be greater that To Date",
                },
              }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomDateInput
                    labelStyle={styles.labelStyle}
                    label={ClinicalSchReportConstants.LABELS.FROM_DATE}
                    value={value}
                    onChange={(date: Dayjs) => {
                      onChange(date);
                      onBlur();
                    }}
                    onOpen={onBlur}
                    format={DATE_FORMAT}
                    minDate={dayjs(new Date().setHours(0, 0, 0, 0)).add(
                      -noOfPastDaysAllowed,
                      "day"
                    )}
                    maxDate={dayjs(new Date().setHours(23, 59, 0, 0)).add(
                      noOfFutureDaysAllowed,
                      "day"
                    )}
                    customDatePickerStyle={
                      errors?.FromTime ? styles.hasError : ""
                    }
                  />
                  {errors?.FromTime?.message && (
                    <FormHelperText className={styles.error}>
                      {errors?.FromTime?.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6} className={styles.multiselectContainer}>
            <Controller
              control={control}
              name="ToTime"
              rules={{
                required: {
                  value: true,
                  message: ClinicalSchReportConstants.ERRORS.TO_DATE,
                },
                validate: {
                  isValid: (value) =>
                    (!!value && value?.isValid()) ||
                    ClinicalSchReportConstants.ERRORS.TO_DATE,
                  isAllowedDate: (value) =>
                    (!value?.isBefore(
                      dayjs(new Date()).add(-noOfPastDaysAllowed, "day"),
                      "date"
                    ) &&
                      !value?.isAfter(
                        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
                        "date"
                      )) ||
                    `Please select a date between ${dayjs(new Date())
                      .add(-noOfPastDaysAllowed, "day")
                      .format(DATE_FORMAT)} to ${dayjs(new Date())
                      .add(noOfFutureDaysAllowed, "day")
                      .format(DATE_FORMAT)}`,
                  isBeforeToDate: (value, formValues: CSGenerateFormDTO) =>
                    !value?.isBefore(formValues.FromTime, "date") ||
                    "To Date should be greater or equal to From Date",
                },
              }}
              render={({
                field: { onChange, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomDateInput
                    labelStyle={styles.labelStyle}
                    label={ClinicalSchReportConstants.LABELS.TO_DATE}
                    value={value}
                    onChange={(date: Dayjs) => {
                      onChange(date);
                      onBlur();
                    }}
                    onOpen={onBlur}
                    format={DATE_FORMAT}
                    minDate={dayjs(new Date().setHours(0, 0, 0, 0)).add(
                      -noOfPastDaysAllowed,
                      "day"
                    )}
                    maxDate={dayjs(new Date().setHours(23, 59, 0, 0)).add(
                      noOfFutureDaysAllowed,
                      "day"
                    )}
                    customDatePickerStyle={
                      errors?.ToTime ? styles.hasError : ""
                    }
                  />
                  {errors?.ToTime?.message && (
                    <FormHelperText className={styles.error}>
                      {errors?.ToTime?.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );

  const modalFooterContnet = (
    <>
      <Box className={styles.saveButtonWrapper}>
        <CustomButton
          buttonLabel={ClinicalSchReportConstants.EXPORT}
          buttonType={Buttontype.Primary}
          clickHandler={handleSubmit(onSubmit)}
        />
      </Box>
    </>
  );

  return (
    <AppointmentModal
      open={open}
      handleClose={() => setOpen(false)}
      modalHeading={ClinicalSchReportConstants.TITLE}
      modalConent={generateReportForm}
      footerContent={modalFooterContnet}
      customClass={styles.clinicalSchdulerReport}
    />
  );
};

export default ClinicalSchedulerReport;
