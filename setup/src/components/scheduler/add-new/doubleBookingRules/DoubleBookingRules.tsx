import style from "./DoubleBookingRules.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  isNumeric,
} from "@root/host/src/constants/common.constants";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Image from "next/image";
import calendarIcon from "@root/assets/Images/icons/calendar.svg";
import { SelectOption } from "@/types/Store.types";
import {
  AddNewDoubleBookingRule,
  GetCompanyCategory,
  GetStoreList,
  UpdateDoubleBookingRule,
} from "@/service/scheduler.service";
import dayjs, { Dayjs } from "dayjs";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { Controller, useForm } from "react-hook-form";
import {
  DoubleBookingFormData,
  DoubleBookingUpdateData,
  DoubleBookingpayload,
} from "@/types/scheduler.types";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";
import CustomTimePicker from "@/components/scheduler/common/CustomTimePicker/CustomTimePicker";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const AddDoubleBookingRules = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  editmode: boolean;
  editFormData: DoubleBookingUpdateData | null;
}) => {
  const minDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );
  const { handleCloseModal, editmode, editFormData } = props;
  const [lanes, setLanes] = useState<SelectOption[]>([]);
  const [schedulerTypeIds, setSchedulerTypeIds] = useState<SelectOption[]>([]);
  const [companies, setCompanies] = useState<SelectOption[]>([]);
  const [selectCompany, setSelectCompany] = useState<SelectOption[]>([]);
  const [selectLaneTypes, setSelectLaneTypes] = useState<SelectOption[]>([]);

  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [storevalueText, setStoreValueText] = useState("");
  const [minTodate, setMinTodate] = useState<any>(dayjs(minDate));

  const handleClose = () => handleCloseModal(false);
  const { showSnackBar } = useSnackBar();

  const methods = useForm<DoubleBookingFormData>({
    mode: "all",
    defaultValues: {
      shouldStopNotAlert: editmode ? editFormData?.ShouldStopNotAlert : true,
      stopOrAlertMessage: editmode ? editFormData?.StopOrAlertMessage : "",
      schedulerTypeId: editmode ? editFormData?.SchedulerType.Id : null,
      storeExamRoomTypeIds: null,
      doubleBookingAllowed: editmode
        ? `${editFormData?.DoubleBookingAllowed}`
        : "",
      sameDayRuleTimeInMinutes: editmode
        ? editFormData?.SameDayRuleTimeInMinutes
        : "",
      fromDate: "",
      toDate: "",
      startTimeHour: null,
      endTimeHour: null,
      displayNote: editmode ? `${editFormData?.DisplayNote}` : "",
      storeIds: [],
      companyCategoryIds: [],
    },
    reValidateMode: "onChange",
  });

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
      case "storeExamRoomTypeIds":
        setSelectLaneTypes(newValue);
        break;
    }
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const updateStores = () => {
    GetStoreList(storevalueText)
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
      if (storevalueText && storevalueText.length >= 3) {
        updateStores();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [storevalueText]);

  const getAllFormData = () => {
    Promise.all([
      getAllMasterLookupByType("StoreExamRoomType"),
      GetCompanyCategory(),
      getAllMasterLookupByType("AppointmentBookingSourceType"),
    ])
      .then((resp) => {
        setLanes(resp[0].data.Result);
        setCompanies(resp[1].data.Result);
        setSchedulerTypeIds(resp[2].data.Result);
        if (editmode && editFormData) {
          methods.setValue(
            "companyCategoryIds",
            editFormData.CompanyCategories.map((data) => data.Id)
          );
          setSelectCompany(editFormData.CompanyCategories);
          methods.setValue(
            "storeIds",
            editFormData.Stores.map((data) => data.Id)
          );
          setSelectLaneTypes(editFormData?.StoreExamRoomTypes);
          methods.setValue(
            "storeExamRoomTypeIds",
            editFormData.StoreExamRoomTypes.map((data) => data.Id)
          );
          methods.setValue(
            "storeIds",
            editFormData.Stores.map((data) => data.Id)
          );
          setSelectStore(editFormData.Stores);
          if (editFormData.StartTime) {
            const startHour = dayjs(
              new Date().setHours(
                Number(editFormData.StartTime?.split(":")[0]),
                Number(editFormData.StartTime?.split(":")[1]),
                0,
                0
              )
            );
            methods.setValue("startTimeHour", startHour);
          }

          if (editFormData.EndTime) {
            const endHour = dayjs(
              new Date().setHours(
                Number(editFormData.EndTime?.split(":")[0]),
                Number(editFormData.EndTime?.split(":")[1]),
                0,
                0
              )
            );

            methods.setValue("endTimeHour", endHour);
          }

          if (editFormData.FromDate) {
            methods.setValue(
              "fromDate",
              dayjs(new Date(editFormData.FromDate)).format(DATE_FORMAT)
            );
          }
          if (editFormData.ToDate) {
            methods.setValue(
              "toDate",
              dayjs(new Date(editFormData.ToDate)).format(DATE_FORMAT)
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

  /**
   *  remove validation from store if
   *  company is exist
   * @param stores
   * @returns
   */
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
    //SchedulerTypeId
    methods.register("schedulerTypeId", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
            .SCHEDULAR_TYPE_ID,
      },
    });
    //Lane Type
    methods.register("storeExamRoomTypeIds", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE.LANE_TYPE,
      },
    });
    //DoubleBookingAllowed
    methods.register("doubleBookingAllowed", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
            .DOUBLE_BOOKING_RULE_ALLOWED,
      },
    });
    //ShouldStopNotAlert
    methods.register("shouldStopNotAlert", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
            .SHOULD_STOP_NOT_ALERT,
      },
    });
    //StopOrAlertMessage
    methods.register("stopOrAlertMessage", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
            .STOP_ALERT_MESSAGE,
      },
    });
    //Fromdate
    methods.register("fromDate", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE
            .FORMDATE_REQUIRED,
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

  const addDoubleBookingRules = (data: DoubleBookingpayload) => {
    AddNewDoubleBookingRule(data)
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

  const updateDoubleBookingRules = (data: DoubleBookingpayload) => {
    UpdateDoubleBookingRule(data)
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

  const validateDateRange = (startDate: string, endDate: string | null) => {
    const currentDate = dayjs().format(DATE_FORMAT);
    const previousStartDate = dayjs(
      editmode ? editFormData?.FromDate : currentDate
    ).format(DATE_FORMAT);
    if (startDate === "Invalid Date") {
      methods.setError("fromDate", {
        type: "custom",
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE.STARTDATE,
      });
      methods.trigger("fromDate");
      return false;
    } else if (endDate === "Invalid Date") {
      methods.setError("toDate", {
        type: "custom",
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE.ENDDATE,
      });
      methods.trigger("toDate");
      return false;
    } else if (dayjs(startDate).isBefore(previousStartDate)) {
      methods.setError("fromDate", {
        type: "custom",
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE.STARTDATE,
      });
      methods.trigger("toDate");
      return false;
    } else if (endDate && dayjs(endDate).isBefore(startDate)) {
      methods.setError("toDate", {
        type: "custom",
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.DOUBLE_BOOKING_RULE.ENDDATE,
      });
      methods.trigger("toDate");
      return false;
    } else {
      return true;
    }
  };

  const handleSubmit = (data: DoubleBookingFormData) => {
    const payload: DoubleBookingpayload = {
      shouldStopNotAlert: data.shouldStopNotAlert,
      stopOrAlertMessage: data.stopOrAlertMessage,
      schedulerTypeId: data.schedulerTypeId,
      StoreExamRoomTypeIds: data.storeExamRoomTypeIds,
      doubleBookingAllowed: data.doubleBookingAllowed,
      sameDayRuleTimeInMinutes: data.sameDayRuleTimeInMinutes,
      fromDate: data.fromDate,
      toDate: data.toDate,
      startTime: data?.startTimeHour
        ? (data?.startTimeHour?.format("HH:mm") as string)
        : null,
      endTime: data?.endTimeHour
        ? (data?.endTimeHour?.format("HH:mm") as string)
        : null,
      displayNote: data.displayNote,
      storeIds: data.storeIds,
      companyCategoryIds: data.companyCategoryIds,
    };
    if (validateDateRange(payload.fromDate!, payload.toDate)) {
      if (editmode && editFormData) {
        payload.id = editFormData.Id;
        updateDoubleBookingRules(payload);
      } else {
        addDoubleBookingRules(payload);
      }
    }
  };

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editmode ? "Edit" : "Add"} Double Booking Rule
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
            {/* Row 1 */}
            <div className={style.formGrid}>
              <Controller
                name="schedulerTypeId"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="schedulerTypeId"
                    >
                      Scheduler Type ID*
                    </InputLabel>
                    <Select
                      id="schedulerTypeId"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = schedulerTypeIds.find(
                          ({ Id }) => Id === value
                        );

                        return option
                          ? option.Description
                          : "Select Scheduler Type ID";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {schedulerTypeIds.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Id}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="doubleBookingAllowed"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="doubleBookingAllowed"
                    >
                      Double Booking Allowed*
                    </InputLabel>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="doubleBookingAllowed"
                      placeholder="Enter number of booking allowed"
                      name="doubleBookingAllowed"
                      className={style.textInput}
                      value={field.value}
                      onChange={(e) => {
                        const value = e.target.value;
                        if ((isNumeric.test(value) && +value < 4) || !value) {
                          field.onChange(e);
                        }
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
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
              <Controller
                name="fromDate"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel} htmlFor="fromDate">
                      Start Date*
                    </InputLabel>
                    <DesktopDatePicker<Dayjs>
                      className={style.textInput}
                      minDate={
                        editmode ? dayjs(editFormData?.FromDate) : dayjs()
                      }
                      value={field.value ? dayjs(field.value) : null}
                      onChange={(value, context) => {
                        methods.setValue(
                          "fromDate",
                          dayjs(value).format(DATE_FORMAT)
                        );
                        setMinTodate(dayjs(value));
                        if (context.validationError) {
                          methods.setError(
                            "fromDate",
                            {
                              type: "custom",
                              message:
                                SCHEDULAR_FORM_VALIDATION_MESSAGE
                                  .DOUBLE_BOOKING_RULE.STARTDATE,
                            },
                            { shouldFocus: true }
                          );
                        } else {
                          methods.clearErrors("fromDate");
                        }
                      }}
                      format={DATE_FORMAT}
                      slots={{
                        openPickerIcon: () => (
                          <Image
                            src={calendarIcon}
                            width={20}
                            height={20.63}
                            alt="calendar-icon"
                          />
                        ),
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
                      End Date
                    </InputLabel>
                    <DesktopDatePicker<Dayjs>
                      className={style.textInput}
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
                                .DOUBLE_BOOKING_RULE.ENDDATE,
                          });
                        } else {
                          methods.clearErrors("toDate");
                        }
                      }}
                      format={DATE_FORMAT}
                      minDate={minTodate}
                      slots={{
                        openPickerIcon: () => (
                          <Image
                            src={calendarIcon}
                            width={20}
                            height={20.63}
                            alt="calendar-icon"
                          />
                        ),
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
            {/* Row 3 */}
            <div className={style.timeFormGrid}>
              <div>
                <Controller
                  control={methods.control}
                  name="startTimeHour"
                  render={({ field, fieldState }) => (
                    <>
                      <CustomTimePicker
                        label={`Start Time`}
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
              </div>
              <div>
                <Controller
                  control={methods.control}
                  name="endTimeHour"
                  render={({ field, fieldState }) => (
                    <>
                      <CustomTimePicker
                        label={`End Time`}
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
              </div>
            </div>
            {/* Row 4 */}
            <div className={style.formGrid}>
              <Controller
                name="storeExamRoomTypeIds"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <SchedulerMultiSelect
                    displayCode={false}
                    label={
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="storeExamRoomTypeIds"
                      >
                        Lane Type *
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectDropDown}
                    list={lanes}
                    keyName="storeExamRoomTypeIds"
                    value={selectLaneTypes}
                    err={{
                      error: fieldState.error ? true : false,
                      errorMessage: fieldState.error?.message,
                    }}
                  />
                )}
              />
            </div>
            {/* Row 5 */}
            <Controller
              name="stopOrAlertMessage"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="message">
                    Message to display for Stop *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="message"
                    placeholder="Enter message"
                    name="note"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    multiline
                    rows={1}
                    error={!!fieldState?.error}
                  />
                  {!!fieldState?.error && (
                    <FormHelperText className={style.error}>
                      {fieldState?.error?.message}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            {/* Row 6 */}
            <div className={style.formGrid}>
              <Controller
                name="sameDayRuleTimeInMinutes"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel} htmlFor="sdhr">
                      Same Day Hour Rule
                    </InputLabel>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="sdhr"
                      placeholder="Enter time (Mins)"
                      name="sdhr"
                      className={style.textInput}
                      value={field.value}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (isNumeric.test(value) || !value) {
                          field.onChange(e);
                        }
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                    />
                  </div>
                )}
              />
              <div>
                <Controller
                  name="storeIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={true}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="Store"
                        >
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
            </div>
            {/* Row 7 */}
            <div className={style.formGrid}>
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
            {/* Row 8 */}
            <Controller
              name="displayNote"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="note">
                    Scheduler Notes
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="note"
                    placeholder="Enter note"
                    name="note"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    multiline
                    rows={1}
                  />
                </div>
              )}
            />
          </Box>
        </LocalizationProvider>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {editmode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddDoubleBookingRules;
