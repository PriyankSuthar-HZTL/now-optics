import style from "./AddNewWorkingHour.module.scss";
import React, { useEffect, useRef, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Image from "next/image";
import calendarIcon from "@root/assets/Images/icons/calendar.svg";
import { SelectOption } from "@/types/Store.types";
import {
  AddWorkingHour,
  GetCompanyCategory,
  GetStoreList,
  getConfigurationByCode as getFutureDaysAllowed,
  getAllMasterLookupByType,
  UpdateWorkingHours,
} from "@/service/scheduler.service";

import dayjs, { Dayjs } from "dayjs";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { Controller, useForm } from "react-hook-form";
import {
  AddWorkingHourRecurrenceDataDTO,
  FrequencyDTO,
  MasterLookUpResultDTO,
  WorkingHourFormData,
  WorkingHourPayload,
  WorkingHourUpdateData,
} from "@/types/scheduler.types";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import {
  AddWorkingHourConstants,
  MasterLookUpTypesConstant,
  SCHEDULAR_FORM_VALIDATION_MESSAGE,
} from "@/constants/scheduler.constant";
import CustomSelectInput from "../../common/CustomSelectInput/CustomSelectInput";
import CustomRecurrence from "../../common/CustomRecurrence/CustomRecurrence";
import CustomTimePicker from "../../common/CustomTimePicker/CustomTimePicker";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const initialDataForRecurrence = {
  IsRecurring: false,
  RecurringPeriodTypeId: null,
  RecurringPeriodInterval: 0,
  RecurringPeriodDayNumber: 0,
  IsRecurringOnSunday: false,
  IsRecurringOnMonday: false,
  IsRecurringOnTuesday: false,
  IsRecurringOnWednesday: false,
  IsRecurringOnThursday: false,
  IsRecurringOnFriday: false,
  IsRecurringOnSaturday: false,
  NoOfOccurrence: 0,
  StartDate: "",
  EndDate: "",
};

const AddNewWorkingHour = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  editMode: boolean;
  editFormData: WorkingHourUpdateData | null;
}) => {
  const minDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );
  const { handleCloseModal, editMode, editFormData } = props;
  const { showSnackBar } = useSnackBar();
  const [companies, setCompanies] = useState<SelectOption[]>([]);
  const [selectCompany, setSelectCompany] = useState<SelectOption[]>([]);
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [storeValueText, setStoreValueText] = useState("");
  const [minToDate, setMinToDate] = useState<any>(dayjs(minDate).add(1, "day"));
  const [recurrenceModal, setRecurrenceModal] = useState<boolean>(false);
  const [recurrenceTypes, setRecurrenceTypes] = useState<
    MasterLookUpResultDTO[] | null
  >(null);
  const customSelectRef = useRef(null);
  const [noOfFutureDaysAllowed, setNoOfFutureDaysAllowed] = useState<number>(0);

  const [recurrenceData, setRecurrenceData] =
    useState<AddWorkingHourRecurrenceDataDTO>({ ...initialDataForRecurrence });

  const [disable, setDisable] = useState<boolean>(false);

  const handleClose = () => handleCloseModal(false);

  const methods = useForm<WorkingHourFormData>({
    mode: "all",
    defaultValues: {
      fromDate: "",
      toDate: "",
      startTimeHour: null,
      endTimeHour: null,
      frequency: "",
      companyCategoryIds: [],
      storeIds: [],
    },
    reValidateMode: "onChange",
  });

  const frequency = methods.watch("frequency");

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: any
  ) => {
    switch (keyName) {
      case "storeIds":
        setSelectStore(newValue);
        break;
      case "companyCategoryIds":
        setSelectCompany(newValue);
        break;
    }
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const updateStores = () => {
    GetStoreList(storeValueText)
      .then((resp) => {
        setStores(resp.data.Result);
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
  }, [storeValueText]);

  const getAllFormData = () => {
    Promise.resolve(GetCompanyCategory())
      .then((resp) => {
        setCompanies(resp.data.Result);
        if (editMode && editFormData) {
          methods.setValue(
            "companyCategoryIds",
            editFormData.CompanyCategories.map((data) => data.Id)
          );
          setSelectCompany(editFormData.CompanyCategories);

          methods.setValue(
            "storeIds",
            editFormData.Stores.map((data) => data.Id)
          );
          setSelectStore(editFormData.Stores);

          const startHour = dayjs(
            new Date().setHours(
              Number(editFormData.StartTime?.split(":")[0]),
              Number(editFormData.StartTime?.split(":")[1]),
              0,
              0
            )
          );
          methods.setValue("startTimeHour", startHour);

          const endHour = dayjs(
            new Date().setHours(
              Number(editFormData.EndTime?.split(":")[0]),
              Number(editFormData.EndTime?.split(":")[1]),
              0,
              0
            )
          );
          methods.setValue("endTimeHour", endHour);

          if (editFormData.StartDate) {
            methods.setValue(
              "fromDate",
              dayjs(new Date(editFormData.StartDate)).format(DATE_FORMAT)
            );
          }

          if (editFormData.EndDate) {
            methods.setValue(
              "toDate",
              dayjs(new Date(editFormData.EndDate)).format(DATE_FORMAT)
            );
          }
        }
      })
      .catch((error) => {
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const storeValidationHandler = (stores: number[]) => {
    const companies = methods.getValues("companyCategoryIds");
    if (companies.length > 0 && stores.length > 0) {
      return true;
    } else if (companies.length === 0 && stores.length === 0) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
        .OPTIONAL_STORE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      return true;
    }
  };

  /**
   * remove validation from company if store exist
   * @param companies
   * @returns
   */
  const companyValidationHandler = (companies: number[]) => {
    const stores = methods.getValues("storeIds");
    if (companies.length > 0 && stores.length > 0) {
      return true;
    } else if (stores.length === 0 && companies.length === 0) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
        .OPTIONAL_COMPANY_MESSAGE;
    } else {
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const registerFormValidation = () => {
    // from date
    methods.register("fromDate", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE
            .FORM_DATE_REQUIRED,
      },
    });

    // frequency
    methods.register("frequency", {
      required: {
        value: true,
        message: "Please select frequency",
      },
    });

    //start hour
    methods.register("startTimeHour", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE
            .START_HOUR_REQUIRED,
      },
      validate: (value) => {
        if (value) {
          const startTime = value?.unix();
          if (startTime) {
            if (methods.getValues("endTimeHour")) {
              const endTime = methods.getValues("endTimeHour")!.unix();
              if (startTime >= endTime) {
                return SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE
                  .START_HOUR_INVALID;
              } else {
                return true;
              }
            }
          }
        } else {
          return true;
        }
      },
    });

    //end hour
    methods.register("endTimeHour", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.END_HOUR_REQUIRED,
      },
      validate: (value) => {
        if (value) {
          const endTime = value?.unix();
          if (endTime) {
            if (methods.getValues("startTimeHour")) {
              const startTime = methods.getValues("startTimeHour")!.unix();
              if (endTime <= startTime) {
                return SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE
                  .END_HOUR_INVALID;
              } else {
                return true;
              }
            }
          }
        } else {
          return true;
        }
      },
    });

    //Company Category
    methods.register("companyCategoryIds", {
      validate: companyValidationHandler,
    });

    //Store
    methods.register("storeIds", {
      validate: storeValidationHandler,
    });
  };

  useEffect(() => {
    getAllFormData();
    registerFormValidation();
  }, []);

  const addWorkingHours = (data: WorkingHourPayload) => {
    AddWorkingHour(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.response?.data?.Error?.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const updateWorkingHours = (data: WorkingHourPayload) => {
    UpdateWorkingHours(data)
      .then((res) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.response?.data?.Error?.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const validateDateRange = (startDate: string, endDate: string | null) => {
    const currentDate = dayjs().format(DATE_FORMAT);
    const previousStartDate = dayjs(currentDate).format(DATE_FORMAT);
    if (startDate === "Invalid Date") {
      methods.setError("fromDate", {
        type: "custom",
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.START_DATE,
      });
      methods.trigger("fromDate");
      return false;
    } else if (endDate === "Invalid Date") {
      methods.setError("toDate", {
        type: "custom",
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.END_DATE,
      });
      methods.trigger("toDate");
      return false;
    } else if (dayjs(startDate).isBefore(previousStartDate)) {
      methods.setError("fromDate", {
        type: "custom",
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.PRE_DATE_ERROR,
      });
      methods.trigger("toDate");
      return false;
    } else if (endDate && dayjs(endDate).isBefore(startDate)) {
      methods.setError("toDate", {
        type: "custom",
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.END_DATE_ERROR,
      });
      methods.trigger("fromDate");
      return false;
    } else {
      return true;
    }
  };

  const handleSubmit = (data: WorkingHourFormData) => {
    const payload: WorkingHourPayload = {
      startDate: dayjs(data.fromDate).format(DATE_FORMAT),
      endDate: data?.toDate ? dayjs(data?.toDate).format(DATE_FORMAT) : null,
      startTime: data?.startTimeHour?.format("HH:mm") as string,
      endTime: data?.endTimeHour?.format("HH:mm") as string,
      isRecurring: data?.isRecurring || recurrenceData.IsRecurring,
      recurringPeriodTypeId:
        data?.recurringPeriodTypeId || recurrenceData?.RecurringPeriodTypeId!,
      recurringPeriodInterval:
        data?.recurringPeriodInterval || recurrenceData.RecurringPeriodInterval,
      recurringPeriodDayNumber:
        data?.recurringPeriodDayNumber ||
        recurrenceData.RecurringPeriodDayNumber,
      isRecurringOnSunday:
        data?.isRecurringOnSunday || recurrenceData.IsRecurringOnSunday,
      isRecurringOnMonday:
        data?.isRecurringOnMonday || recurrenceData.IsRecurringOnMonday,
      isRecurringOnTuesday:
        data?.isRecurringOnTuesday || recurrenceData.IsRecurringOnTuesday,
      isRecurringOnWednesday:
        data?.IsRecurringOnWednesday || recurrenceData.IsRecurringOnWednesday,
      isRecurringOnThursday:
        data?.isRecurringOnThursday || recurrenceData.IsRecurringOnThursday,
      isRecurringOnFriday:
        data?.isRecurringOnFriday || recurrenceData.IsRecurringOnFriday,
      isRecurringOnSaturday:
        data?.isRecurringOnSaturday || recurrenceData.IsRecurringOnSaturday,
      numberOfRecurrence:
        data?.numberOfRecurrence || recurrenceData.NoOfOccurrence,
      storeIds: data?.storeIds,
      companyCategoryIds: data?.companyCategoryIds,
    };

    if (validateDateRange(payload.startDate!, payload.endDate)) {
      if (editMode && editFormData) {
        payload.id = editFormData.Id;
        updateWorkingHours(payload);
      } else {
        addWorkingHours(payload);
      }
    } else {
      showSnackBar(
        "Please select valid date in custom recurrence",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  // for opening the recurrence modal
  const monthOptionClickHandler = (event: React.MouseEvent<HTMLElement>) => {
    event.persist();
    if (
      event.currentTarget.dataset.value === AddWorkingHourConstants.CUSTOM &&
      recurrenceModal === false
    ) {
      setRecurrenceModal(true);
      setDisable(false);
    } else if (
      event.currentTarget.dataset.value === AddWorkingHourConstants.NO_REPEAT
    ) {
      setDisable(true);
      methods.setValue("toDate", methods.getValues("fromDate"));
    }
  };

  const updateEndDate = (date: Dayjs) => {
    if (frequency === AddWorkingHourConstants.CUSTOM) {
      methods.setValue(
        "toDate",
        dayjs(date).format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        {
          shouldTouch: true,
          shouldValidate: true,
        }
      );
    }
  };

  useEffect(() => {
    getFutureDaysAllowed(
      MasterLookUpTypesConstant.CLINICAL_SCHEDULE_FUTURE_DAY_RESTRICTION
    )
      .then((response) => {
        setNoOfFutureDaysAllowed(Number(response.data.Result));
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

  // getting master lookup list.
  useEffect(() => {
    getAllMasterLookupByType(
      MasterLookUpTypesConstant.CLINICAL_SCHEDULE_RECURRING_TYPE
    )
      .then((response) => {
        setRecurrenceTypes(response?.data?.Result);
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

  useEffect(() => {
    if (editMode) {
      setRecurrenceData({
        IsRecurring: editFormData?.IsRecurring!,
        RecurringPeriodTypeId: editFormData?.RecurringPeriodTypeId!,
        RecurringPeriodInterval: editFormData?.RecurringPeriodInterval!,
        RecurringPeriodDayNumber: editFormData?.RecurringPeriodDayNumber!,
        IsRecurringOnSunday: editFormData?.IsRecurringOnSunday!,
        IsRecurringOnMonday: editFormData?.IsRecurringOnMonday!,
        IsRecurringOnTuesday: editFormData?.IsRecurringOnTuesday!,
        IsRecurringOnWednesday: editFormData?.IsRecurringOnWednesday!,
        IsRecurringOnThursday: editFormData?.IsRecurringOnThursday!,
        IsRecurringOnFriday: editFormData?.IsRecurringOnFriday!,
        IsRecurringOnSaturday: editFormData?.IsRecurringOnSaturday!,
        NoOfOccurrence: editFormData?.NumberOfRecurrence!,
        StartDate: editFormData?.StartDate!,
        EndDate: editFormData?.EndDate!,
      });
      methods.setValue(
        "frequency",
        editFormData?.IsRecurring!
          ? AddWorkingHourConstants.SCHEDULE_FOR[1].value
          : AddWorkingHourConstants.SCHEDULE_FOR[0].value
      );
      if (editFormData?.IsRecurring!) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    }
  }, []);

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editMode ? "Edit" : "Add"} Working Hours
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={methods.handleSubmit(handleSubmit)}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box className={style.formGroup}>
            {/* Row  1*/}
            <div className={style.dateGrid}>
              <Controller
                name="fromDate"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel} htmlFor="fromDate">
                      From Date*
                    </InputLabel>
                    <DesktopDatePicker<Dayjs>
                      className={style.textInput}
                      minDate={
                        editMode
                          ? dayjs(editFormData?.StartDate)
                          : dayjs().add(1, "day")
                      }
                      value={field.value ? dayjs(field.value) : null}
                      onChange={(value, context) => {
                        methods.setValue(
                          "fromDate",
                          dayjs(value).format(DATE_FORMAT)
                        );
                        setMinToDate(dayjs(value));
                        if (context.validationError) {
                          methods.setError(
                            "fromDate",
                            {
                              type: "custom",
                              message:
                                SCHEDULAR_FORM_VALIDATION_MESSAGE
                                  .WORKING_HOUR_RULE.START_DATE,
                            },
                            { shouldFocus: true }
                          );
                        } else {
                          methods.clearErrors("fromDate");
                        }
                      }}
                      format={DATE_FORMAT}
                      slotProps={{
                        openPickerIcon: () => {
                          return (
                            <Image
                              src={calendarIcon}
                              alt="date"
                              height={24}
                              width={24}
                              className={style.iconStyle}
                              color="black"
                            />
                          );
                        },
                        textField: {
                          inputProps: {
                            "data-testid": "add-new-store-opening-date-time",
                          },
                          error: !!fieldState?.error,
                        },
                      }}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="toDate"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel} htmlFor="toDate">
                      To Date
                    </InputLabel>
                    <DesktopDatePicker<Dayjs>
                      className={style.textInput}
                      disabled={disable}
                      value={field.value ? dayjs(field.value) : null}
                      onChange={(value, context) => {
                        methods.setValue(
                          "toDate",
                          dayjs(value).format(DATE_FORMAT)
                        );
                        if (context.validationError) {
                          methods.setError("toDate", {
                            type: "deps",
                            message:
                              SCHEDULAR_FORM_VALIDATION_MESSAGE
                                .WORKING_HOUR_RULE.END_DATE,
                          });
                        } else {
                          methods.clearErrors("toDate");
                        }
                      }}
                      format={DATE_FORMAT}
                      minDate={
                        methods.getValues("fromDate")
                          ? dayjs(methods.getValues("fromDate")).add(1, "day")
                          : dayjs().add(1, "day")
                      }
                      slotProps={{
                        openPickerIcon: () => {
                          return (
                            <div className={style.dateTimeIconWrapper}>
                              <Image
                                src={calendarIcon}
                                alt="date"
                                height={24}
                                width={24}
                                className={style.iconStyle}
                                color="black"
                              />
                            </div>
                          );
                        },
                        textField: {
                          inputProps: {
                            "data-testid": "add-new-store-closing-date-time",
                          },
                          error: !!fieldState?.error,
                        },
                      }}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            </div>
            {/* Row 2 */}
            <div className={style.dateGrid}>
              <Box>
                <Controller
                  control={methods.control}
                  name="startTimeHour"
                  render={({ field, fieldState }) => (
                    <>
                      <CustomTimePicker
                        label={`Start Time*`}
                        labelStyle={style.labelStyle}
                        value={field.value}
                        onChange={(newValue: Dayjs, context: any) => {
                          methods.setValue("startTimeHour", newValue);
                          methods.trigger("startTimeHour");
                          methods.trigger("endTimeHour");
                        }}
                        onBlur={field.onBlur}
                        slotProps={{
                          textField: {
                            inputProps: {
                              "data-testid": "add-new-store-opening-date-time",
                            },
                            error: !!fieldState?.error,
                          },
                        }}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </>
                  )}
                />
              </Box>
              <Box>
                <Controller
                  control={methods.control}
                  name="endTimeHour"
                  render={({ field, fieldState }) => (
                    <>
                      <CustomTimePicker
                        label={`End Time*`}
                        labelStyle={style.labelStyle}
                        value={field.value}
                        onChange={(newValue: Dayjs, context: any) => {
                          methods.setValue("endTimeHour", newValue);
                          methods.trigger("endTimeHour");
                          methods.trigger("startTimeHour");
                        }}
                        onBlur={field.onBlur}
                        slotProps={{
                          textField: {
                            inputProps: {
                              "data-testid": "add-new-store-end-date-time",
                            },
                            error: !!fieldState?.error,
                          },
                        }}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </>
                  )}
                />
              </Box>
            </div>
            {/* Row 3 */}
            <div>
              <Box>
                <Controller
                  control={methods.control}
                  rules={{
                    required: true,
                    validate: (value) => !!value,
                  }}
                  name="frequency"
                  render={({ field, fieldState }) => (
                    <>
                      <CustomSelectInput
                        ref={customSelectRef}
                        label={AddWorkingHourConstants.LABEL.FREQUENCY}
                        items={AddWorkingHourConstants.SCHEDULE_FOR?.map(
                          (item: FrequencyDTO) => {
                            return {
                              name: item.name,
                              value: item.value,
                            };
                          }
                        )}
                        value={field.value}
                        onClose={monthOptionClickHandler}
                        onOpen={field.onBlur}
                        onChange={(newValue: string) => {
                          field.onChange(newValue ? newValue : "");
                        }}
                        labelStyle={style.labelStyle}
                        outerStyle={style.outerStyleScheduleFor}
                        error={!!fieldState?.error}
                      />
                    </>
                  )}
                />
                {methods.formState.errors.toDate?.ref?.value ===
                "Invalid Date" ? (
                  <FormHelperText className={style.error}>
                    {methods.formState.errors.toDate?.message}
                  </FormHelperText>
                ) : (
                  ""
                )}
                {methods.formState.errors.frequency?.type == "required" ? (
                  <FormHelperText className={style.error}>
                    Please select frequency.
                  </FormHelperText>
                ) : (
                  ""
                )}
              </Box>
              <CustomRecurrence
                recurrenceTypes={recurrenceTypes}
                openPopOver={recurrenceModal}
                setOpenPopOver={setRecurrenceModal}
                anchorElement={customSelectRef.current}
                updateEndDate={updateEndDate}
                fromDate={dayjs(methods.watch("fromDate"))}
                toDate={dayjs(methods.watch("toDate"))}
                numberOfFutureDaysAllowed={noOfFutureDaysAllowed}
                setRecurrenceData={setRecurrenceData}
                recurrenceData={recurrenceData}
                customRecurrenceType={"WorkingHour"}
              />
            </div>
            {/* Row 4 */}
            <div>
              <Controller
                name="storeIds"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <SchedulerMultiSelect
                    displayCode={true}
                    label={
                      <InputLabel className={style.inputLabel} htmlFor="Store">
                        Store
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectDropDown}
                    list={stores}
                    keyName="storeIds"
                    value={selectStore}
                    onChange={setStoreValueText}
                    err={{
                      error: fieldState.error ? true : false,
                      errorMessage: fieldState.error?.message,
                    }}
                  />
                )}
              />
            </div>
            {/* Row 5 */}
            <div>
              <Controller
                name="companyCategoryIds"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <SchedulerMultiSelect
                    displayCode={false}
                    label={
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="Company"
                      >
                        Company
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectDropDown}
                    list={companies}
                    keyName="companyCategoryIds"
                    value={selectCompany}
                    err={{
                      error: fieldState.error ? true : false,
                      errorMessage: fieldState.error?.message,
                    }}
                  />
                )}
              />
            </div>
          </Box>
        </LocalizationProvider>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {editMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewWorkingHour;
