import {
  Avatar,
  Box,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Popover,
  Radio,
  Stack,
  Typography,
} from "@mui/material";
import React, { useCallback, useEffect } from "react";
import styles from "./CustomRecurrence.module.scss";
import { CustomRecurrenceConstants } from "../../../../constants/scheduler.constant";
import CustomSelectInput from "../CustomSelectInput/CustomSelectInput";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import CustomInputNumber from "../CustomInputNumber/CustomInputNumber";

import CustomDateInput from "../CustomDateInput/CustomDateInput";
import {
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  DOCTOR_SCHEDULER_DATE_FORMAT,
} from "@root/host/src/constants/common.constants";
import CustomButton from "../CustomButton/CustomButton";
import {
  AddWorkingHourRecurrenceDataDTO,
  CustomRecurrenceFormDTO,
  CustomRecurrencePropsDTO,
  MonthlyOptionDTO,
  WeekDayDTO,
  ButtonType,
} from "../../../../types/scheduler.types";
import { repeatMonthlyOption } from "../../../../utils/customMonthlyDateOptions";
import { MasterLookUpResultDTO } from "../../../../types/scheduler.types";

const initialDataForRecurrence = {
  IsRecurring: false,
  RecurringPeriodTypeId: 0,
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

const CustomRecurrence = (props: CustomRecurrencePropsDTO) => {
  const {
    openPopOver,
    setOpenPopOver,
    anchorElement,
    recurrenceTypes,
    setRecurrenceData,
    updateEndDate,
    fromDate,
    toDate,
    numberOfFutureDaysAllowed,
    recurrenceData,
    customRecurrenceType
  } = props;

  const getWeeklyTimeId = useCallback(() => {
    const timeId = recurrenceTypes?.find((item) => {
      return item.Code === CustomRecurrenceConstants.WEEKLY.Code;
    });
    return timeId?.Id;
  }, [recurrenceTypes]);

  const getMonthlyTimeId = useCallback(() => {
    const timeId = recurrenceTypes?.find((item) => {
      return item.Code === CustomRecurrenceConstants.MONTHLY.Code;
    });
    return timeId?.Id;
  }, [recurrenceTypes]);

  const {
    IsRecurring,
    RecurringPeriodDayNumber,
    RecurringPeriodInterval,
    EndDate,
    NoOfOccurrence,
    RecurringPeriodTypeId,
    IsRecurringOnFriday,
    IsRecurringOnMonday,
    IsRecurringOnSaturday,
    IsRecurringOnSunday,
    IsRecurringOnThursday,
    IsRecurringOnTuesday,
    IsRecurringOnWednesday,
  } = recurrenceData;

  const [endsOnCheckBox, setEndsOnCheckBox] = React.useState<boolean>(false);

  const [selectedDays, setSelectedDays] = React.useState<string[]>(() => {
    const day = fromDate?.format("dddd");
    if (!!day) {
      return [day];
    }
    return [];
  });

  useEffect(() => {
    const day = fromDate?.format("dddd");
    if (!!day) {
      setSelectedDays([day]);
    }
  }, [fromDate]);

  const [selectedDaysError, setSelectedDaysError] =
    React.useState<boolean>(false);

  const monthlySelectOptions = React.useMemo(() => {
    return repeatMonthlyOption(
      fromDate?.format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
    );
  }, [fromDate]);

  const checkBoxHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEndsOnCheckBox(event.target.checked);
  }

  useEffect(() => {
    if (toDate?.isValid()) {
      setValue("endsOn", CustomRecurrenceConstants.ENDS_ON_VALUE_DATE, {
        shouldTouch: true,
        shouldValidate: true,
      });
      setValue("endsOnDate", toDate, {
        shouldTouch: true,
        shouldValidate: true,
      });
      setEndsOnCheckBox(true);
    }
  }, [toDate])

  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CustomRecurrenceFormDTO>({
    mode: "all",
    defaultValues: {
      repeatEveryNumber: 1,
      repeatEveryDuration: `${getWeeklyTimeId() ? getWeeklyTimeId() : ""}`,
      repeatOnDayValues: [],
      repeatOnMonthDate: "",
      endsOn: CustomRecurrenceConstants.ENDS_ON_VALUE_RECURRENCE,
      endsOnDate: dayjs(new Date()).add(numberOfFutureDaysAllowed, "days"),
      noOfOurrenceValue: 1,
    },
  });

  useEffect(() => {
    if (IsRecurring && openPopOver) {
      setValue("repeatEveryDuration", String(RecurringPeriodTypeId), {
        shouldTouch: true,
        shouldValidate: true,
      });
      setValue("repeatEveryNumber", RecurringPeriodInterval, {
        shouldTouch: true,
        shouldValidate: true,
      });

      if (RecurringPeriodTypeId === getWeeklyTimeId()) {
        const selectedDaysInSchedule = [];
        if (IsRecurringOnSunday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.SUNDAY);
        }
        if (IsRecurringOnMonday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.MONDAY);
        }
        if (IsRecurringOnTuesday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.TUESDAY);
        }
        if (IsRecurringOnWednesday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.WEDNESDAY);
        }
        if (IsRecurringOnThursday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.THURSDAY);
        }
        if (IsRecurringOnFriday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.FRIDAY);
        }
        if (IsRecurringOnSaturday) {
          selectedDaysInSchedule.push(CustomRecurrenceConstants.SATURDAY);
        }

        setSelectedDays(selectedDaysInSchedule);
        setValue("repeatOnDayValues", selectedDaysInSchedule, {
          shouldTouch: true,
          shouldValidate: true,
        });
      } else if (
        RecurringPeriodTypeId === getMonthlyTimeId()
      ) {
        const options = repeatMonthlyOption(
          fromDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
        );
        setValue("repeatOnMonthDate", options[0].name, {
          shouldTouch: true,
          shouldValidate: true,
        });
      }

      if (NoOfOccurrence !== 0) {
        setValue("endsOn", CustomRecurrenceConstants.ENDS_ON_VALUE_RECURRENCE, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("noOfOurrenceValue", NoOfOccurrence, {
          shouldTouch: true,
          shouldValidate: true,
        });
      } else {
        setValue("endsOn", CustomRecurrenceConstants.ENDS_ON_VALUE_DATE, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("endsOnDate", toDate, {
          shouldTouch: true,
          shouldValidate: true,
        });
      }
    } else if (!IsRecurring && openPopOver === true && fromDate?.isValid()) {
      const day = fromDate?.format("dddd");
      if (!!day) {
        setSelectedDays([day]);
      }
    }
  }, [
    RecurringPeriodDayNumber,
    RecurringPeriodInterval,
    NoOfOccurrence,
    RecurringPeriodTypeId,
    IsRecurringOnFriday,
    IsRecurringOnMonday,
    IsRecurringOnSaturday,
    IsRecurringOnSunday,
    IsRecurringOnThursday,
    IsRecurringOnTuesday,
    IsRecurringOnWednesday,
    IsRecurring,
    setValue,
    openPopOver,
    fromDate,
    toDate,
    getWeeklyTimeId,
    getMonthlyTimeId
  ]);

  const handlePopoverClose = () => {
    reset();
    setOpenPopOver(false);
  };

  const selectDayHandler = (value: string) => {
    if (selectedDays?.find((item) => item === value)) {
      const selectedDaysArr = [...selectedDays];
      const filterdArray = selectedDaysArr.filter((item) => item !== value);
      setSelectedDays(filterdArray);
      if (filterdArray.length <= 0) {
        setSelectedDaysError(true);
      }
    } else {
      const selectedDaysArr = [...selectedDays, value];
      if (selectedDaysArr.length > 0) {
        setSelectedDaysError(false);
      }
      setSelectedDays(selectedDaysArr);
    }
  };

  const onSubmit: SubmitHandler<CustomRecurrenceFormDTO> = (data) => {
    const {
      endsOn,
      endsOnDate,
      noOfOurrenceValue,
      repeatEveryDuration,
      repeatEveryNumber,
      repeatOnMonthDate,
    } = data;

    let daysSelected = selectedDays;

    const getWeeklyId = getWeeklyTimeId();
    const getMonthlyId = getMonthlyTimeId();

    if (
      Number(repeatEveryDuration) === getWeeklyId &&
      daysSelected?.length === 0
    ) {
      setSelectedDaysError(true);
      return;
    }

    const dataToSet: AddWorkingHourRecurrenceDataDTO = {
      IsRecurring: true,
      RecurringPeriodTypeId: !!repeatEveryDuration
        ? Number(repeatEveryDuration)
        : 0,
      RecurringPeriodInterval: !!repeatEveryNumber ? repeatEveryNumber : 0,
      RecurringPeriodDayNumber: 0,
      IsRecurringOnSunday: false,
      IsRecurringOnMonday: false,
      IsRecurringOnTuesday: false,
      IsRecurringOnWednesday: false,
      IsRecurringOnThursday: false,
      IsRecurringOnFriday: false,
      IsRecurringOnSaturday: false,
      NoOfOccurrence: 0,
      StartDate: fromDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
      EndDate: "",
    };

    if (endsOnCheckBox) {
      if (endsOn === "recurrence") {
        dataToSet.NoOfOccurrence = noOfOurrenceValue;
      } else {
        dataToSet.EndDate = endsOnDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT);
        updateEndDate(endsOnDate);
      }
    }

    if (Number(repeatEveryDuration) === getMonthlyId) {
      dataToSet.RecurringPeriodDayNumber = fromDate?.date();
    }

    if (Number(repeatEveryDuration) === getWeeklyId) {
      dataToSet.IsRecurringOnSunday = !!daysSelected.find(
        (ele) => ele === "Sunday"
      );
      dataToSet.IsRecurringOnMonday = !!daysSelected.find(
        (ele) => ele === "Monday"
      );

      dataToSet.IsRecurringOnTuesday = !!daysSelected.find(
        (ele) => ele === "Tuesday"
      );

      dataToSet.IsRecurringOnWednesday = !!daysSelected.find(
        (ele) => ele === "Wednesday"
      );

      dataToSet.IsRecurringOnThursday = !!daysSelected.find(
        (ele) => ele === "Thursday"
      );

      dataToSet.IsRecurringOnFriday = !!daysSelected.find(
        (ele) => ele === "Friday"
      );

      dataToSet.IsRecurringOnSaturday = !!daysSelected.find(
        (ele) => ele === "Saturday"
      );
    }
    setRecurrenceData({ ...dataToSet });
    setOpenPopOver(false);
  };

  const repeatEveryDuration = watch("repeatEveryDuration");
  const endsOnValue = watch("endsOn");

  return (
    <>
      <Popover
        id="custom-recurrence-popover"
        open={openPopOver}
        anchorEl={anchorElement}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        className={styles.customRecurrenceMenu}
      >
        <Box className={styles.customRecurrenceContent}>
          <form>
            <Typography className={styles.heading}>
              {CustomRecurrenceConstants.CUSTOM_RECURRENCE}
            </Typography>
            <Box className={styles.repeatEveryWrapper}>
              <Box className={styles.repeatEveryNumberWrapper}>
                <Box className={styles.repeatEveryInputWrapper}>
                  <Box className={styles.repeatEveryNumberWrapper}>
                    <Typography className={styles.subHeading}>
                      {CustomRecurrenceConstants.REPEAT_EVERY}
                    </Typography>

                    <Controller
                      control={control}
                      name="repeatEveryNumber"
                      rules={{
                        required: true,
                        validate: (value) =>
                          !!value &&
                          value >= CustomRecurrenceConstants.REPEAT_EVERY_MIN &&
                          value <=
                          (numberOfFutureDaysAllowed
                            ? numberOfFutureDaysAllowed
                            : CustomRecurrenceConstants.REPEAT_EVERY_MAX),
                      }}
                      render={({
                        field: { onChange, name, value, onBlur },
                        fieldState: { invalid, isDirty },
                        formState: { errors },
                      }) => (
                        <>
                          <CustomInputNumber
                            value={value}
                            onChange={(newValue: number) => {
                              onChange(newValue);
                              onBlur();
                            }}
                            setValueHandler={(value: number) =>
                              setValue(name, value, {
                                shouldTouch: true,
                                shouldValidate: true,
                              })
                            }
                            maxValue={
                              numberOfFutureDaysAllowed
                                ? numberOfFutureDaysAllowed
                                : CustomRecurrenceConstants.REPEAT_EVERY_MAX
                            }
                            minValue={
                              CustomRecurrenceConstants.REPEAT_EVERY_MIN
                            }
                          />
                        </>
                      )}
                    />
                  </Box>

                  <Box>
                    <Controller
                      control={control}
                      name="repeatEveryDuration"
                      rules={{ required: true, validate: (value) => !!value }}
                      render={({
                        field: { onChange, name, value, onBlur },
                        fieldState: { invalid, isDirty },
                        formState: { errors },
                      }) => (
                        <>
                          <CustomSelectInput
                            items={recurrenceTypes?.map(
                              (item: MasterLookUpResultDTO) => {
                                return {
                                  name: item.Description,
                                  value: item.Id,
                                };
                              }
                            )}
                            onOpen={onBlur}
                            customselectclass={styles.customselectclass}
                            custommenuliststyle={styles.custommenuliststyle}
                            value={value}
                            onChange={(newValue: string) => {
                              onChange(newValue ? newValue : "");
                            }}
                          />
                        </>
                      )}
                    />
                  </Box>
                </Box>
                <Box className={styles.repeatEveryErrorWrapper}>
                  <Box>
                    {errors.repeatEveryNumber?.type == "required" ? (
                      <FormHelperText className={styles.error}>
                        Please enter a valid value.
                      </FormHelperText>
                    ) : (
                      ""
                    )}
                    {errors.repeatEveryNumber?.type == "validate" ? (
                      <FormHelperText className={styles.error}>
                        Please enter a value between&nbsp;
                        {CustomRecurrenceConstants.REPEAT_EVERY_MIN} to &nbsp;
                        {numberOfFutureDaysAllowed
                          ? numberOfFutureDaysAllowed
                          : CustomRecurrenceConstants.REPEAT_EVERY_MAX}
                        .
                      </FormHelperText>
                    ) : (
                      ""
                    )}
                  </Box>
                  <Box>
                    {errors.repeatEveryDuration?.type == "required" ||
                      errors.repeatEveryDuration?.type == "validate" ? (
                      <FormHelperText className={styles.error}>
                        Please select a valid repeat period value.
                      </FormHelperText>
                    ) : (
                      ""
                    )}
                  </Box>
                </Box>
              </Box>

              <Box className={styles.repeatEveryItemOptionsWrapper}>
                {Number(repeatEveryDuration) ===
                  getWeeklyTimeId() ? (
                  <Box className={styles.repeatOnOptionsContent}>
                    <Box className={styles.subHeadingWrapper}>
                      <Typography className={styles.subHeading}>
                        {CustomRecurrenceConstants.REPEAT_ON}
                      </Typography>
                    </Box>
                    <Box>
                      <Stack
                        direction="row"
                        spacing={2}
                        className={styles.avtarContainer}
                      >
                        {CustomRecurrenceConstants.WEEK_DAYS_OPTIONS.map(
                          (item: WeekDayDTO) => (
                            <Avatar
                              key={item.id}
                              className={`${styles.weekDayAvatarStyle} ${selectedDays.find((day) => day === item.name)
                                ? styles.weekDaySelectedStyle
                                : ""
                                }`}
                              onClick={() => selectDayHandler(item.name)}
                            >
                              {item.name.charAt(0)}
                            </Avatar>
                          )
                        )}
                      </Stack>
                      {selectedDaysError && (
                        <FormHelperText
                          className={`${styles.error} ${styles.weekDaysError}  `}
                        >
                          Please select at least one week day.
                        </FormHelperText>
                      )}
                    </Box>
                  </Box>
                ) : Number(repeatEveryDuration) ===
                  getMonthlyTimeId() ? (
                  <Box className={styles.monthOptionWrapper}>
                    <Controller
                      control={control}
                      name="repeatOnMonthDate"
                      rules={{ required: true }}
                      render={({
                        field: { onChange, name, value, onBlur },
                        fieldState: { invalid, isDirty },
                        formState: { errors },
                      }) => (
                        <>
                          <CustomSelectInput
                            items={monthlySelectOptions.map(
                              (item: MonthlyOptionDTO) => {
                                return {
                                  name: item.name,
                                  value: item.name,
                                };
                              }
                            )}
                            customselectclass={styles.customselectclass}
                            custommenuliststyle={styles.custommenuliststyle}
                            value={value}
                            onChange={(newValue: string) => {
                              onChange(newValue ? newValue : "");
                              onBlur();
                            }}
                            outerStyle={styles.outerStyle}
                          />
                          {errors.repeatOnMonthDate?.type == "required" ? (
                            <FormHelperText className={styles.error}>
                              Please select a valid monthly option
                            </FormHelperText>
                          ) : (
                            ""
                          )}
                        </>
                      )}
                    />
                  </Box>
                ) : (
                  <></>
                )}
              </Box>
            </Box>
            <Box className={styles.endsHeadingWrapper}>
              <Box className={styles.check}>
                <FormControlLabel
                  control={<Checkbox onChange={checkBoxHandler} checked={endsOnCheckBox} />}
                  label={CustomRecurrenceConstants.ENDS}
                  labelPlacement="start"
                />
              </Box>
            </Box>
            {endsOnCheckBox ? <Box className={styles.endsOnWrapper}>
              <Box className={styles.radioOuterWrapper}>
                <Box>
                  <Controller
                    control={control}
                    name="endsOn"
                    rules={{ required: true }}
                    render={({
                      field: { onChange, name, value, onBlur },
                      fieldState: { invalid, isDirty },
                      formState: { errors },
                    }) => (
                      <Box className={styles.radioInputWrapper}>
                        <Radio
                          value={CustomRecurrenceConstants.ENDS_ON_VALUE_DATE}
                          checked={
                            value ==
                            CustomRecurrenceConstants.ENDS_ON_VALUE_DATE
                          }
                          onChange={(newValue) => {
                            onChange(newValue);
                            onBlur();
                          }}
                          color="primary"
                          className={styles.radioButton}
                        />
                        <label>{CustomRecurrenceConstants.ON}</label>
                      </Box>
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    control={control}
                    name="endsOnDate"
                    rules={{
                      validate: (value) => !!value && value.isValid()
                    }}
                    render={({
                      field: { onChange, name, value, onBlur },
                      fieldState: { invalid, isDirty },
                      formState: { errors },
                    }) => (
                      <>
                        <CustomDateInput
                          outerStyle={styles.outerStyle}
                          labelStyle={styles.labelStyle}
                          disabled={
                            endsOnValue !==
                            CustomRecurrenceConstants.ENDS_ON_VALUE_DATE
                          }
                          value={value}
                          minDate={dayjs(new Date())}
                          onChange={(date: Dayjs) => {
                            onChange(date);
                            onBlur();
                          }}
                          typeOfPicker="mobile"
                          format={DOCTOR_SCHEDULER_DATE_FORMAT}
                          customDatePickerStyle={styles.customDatePickerStyle}
                        />
                        {errors.endsOnDate?.type == "validate" ? (
                          <FormHelperText className={styles.error}>
                            Please select a valid date.
                          </FormHelperText>
                        ) : (
                          ""
                        )}
                      </>
                    )}
                  />
                </Box>
              </Box>
              <Box className={styles.radioOuterWrapper}>
                <Box>
                  <Controller
                    control={control}
                    name="endsOn"
                    rules={{ required: true }}
                    render={({
                      field: { onChange, name, value, onBlur },
                      fieldState: { invalid, isDirty },
                      formState: { errors },
                    }) => (
                      <Box className={styles.radioInputWrapper}>
                        <Radio
                          checked={
                            value ==
                            CustomRecurrenceConstants.ENDS_ON_VALUE_RECURRENCE
                          }
                          value={
                            CustomRecurrenceConstants.ENDS_ON_VALUE_RECURRENCE
                          }
                          onChange={(newValue) => {
                            onChange(newValue);
                            onBlur();
                          }}
                          color="primary"
                          className={styles.radioButton}
                        />
                        <label>
                          {CustomRecurrenceConstants.NO_OF_OCURRENCE}
                        </label>
                      </Box>
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    control={control}
                    name="noOfOurrenceValue"
                    rules={{
                      required: true,
                      validate: (value) =>
                        !!value &&
                        value >= CustomRecurrenceConstants.REPEAT_EVERY_MIN &&
                        value <=
                        (numberOfFutureDaysAllowed
                          ? numberOfFutureDaysAllowed
                          : CustomRecurrenceConstants.REPEAT_EVERY_MAX),
                    }}
                    render={({
                      field: { onChange, name, value, onBlur },
                      fieldState: { invalid, isDirty },
                      formState: { errors },
                    }) => (
                      <>
                        <CustomInputNumber
                          value={value}
                          disabled={endsOnValue !== "recurrence"}
                          onChange={(newValue: number) => {
                            onChange(newValue);
                            onBlur();
                          }}
                          setValueHandler={(value: number) =>
                            setValue(name, value, {
                              shouldTouch: true,
                              shouldValidate: true,
                            })
                          }
                          maxValue={
                            numberOfFutureDaysAllowed
                              ? numberOfFutureDaysAllowed
                              : CustomRecurrenceConstants.NO_OF_RECURRENCE_MAX
                          }
                          minValue={
                            CustomRecurrenceConstants.NO_OF_RECURRENCE_MIN
                          }
                        />
                        {errors.noOfOurrenceValue?.type == "required" ? (
                          <FormHelperText className={styles.error}>
                            Please enter a valid recurrence value.
                          </FormHelperText>
                        ) : (
                          ""
                        )}
                        {errors.noOfOurrenceValue?.type == "validate" ? (
                          <FormHelperText className={styles.error}>
                            Please enter recurrence value between&nbsp;
                            {CustomRecurrenceConstants.NO_OF_RECURRENCE_MIN} to
                            &nbsp;
                            {numberOfFutureDaysAllowed
                              ? numberOfFutureDaysAllowed
                              : CustomRecurrenceConstants.NO_OF_RECURRENCE_MAX}
                            .
                          </FormHelperText>
                        ) : (
                          ""
                        )}
                      </>
                    )}
                  />
                </Box>
              </Box>
            </Box> : null}
            <Box className={styles.buttonsWrapper}>
              <Box>
                <CustomButton
                  buttonLabel={CustomRecurrenceConstants.CANCEL}
                  clickHandler={handlePopoverClose}
                  buttonType={ButtonType.Primary}
                />
              </Box>
              <Box>
                <CustomButton
                  buttonLabel={CustomRecurrenceConstants.DONE}
                  clickHandler={handleSubmit(onSubmit)}
                  buttonType={ButtonType.Secondary}
                />
              </Box>
            </Box>
          </form>
        </Box>
      </Popover>
    </>
  );
};

export default CustomRecurrence;
