import React, { useContext, useEffect, useState } from "react";
import {
  LocalizationProvider,
  DesktopDatePicker,
  DayCalendarSkeleton,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Image from "next/image";
import { Box, IconButton, Button, AlertColor } from "@mui/material";

import calendarIcon from "../../../../../assets/Images/icons/calendar.svg";
import prevIcon from "../../../../../assets/Images/icons/prevIcon(datePicker).svg";
import nextIcon from "../../../../../assets/Images/icons/nextIcon(datePicker).svg";
import styles from "./CustomDatePicker.module.scss";
import { CustomDatePickerConstant } from "../../../constants/customDatePicker.constants";
import {
  APPOINTMENT_RESCHEDULE_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import dayjs, { Dayjs } from "dayjs";
import { CustomDatePickerPropsDTO } from "../../../types/appointments.types";
import useCurrentDateTime from "@/hooks/useCurrentDateTime";
import { SideBarContext } from "@/context/SideBarStateContext";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { timezoneConverter } from "../../../../../host/src/utils/timezone.utils";

import pickerStyle from "./PickersDay.module.scss";
import { PickersDay, PickersDayProps } from "@mui/x-date-pickers/PickersDay";
import { GetDoctorsAvailbilityDaysInMonth } from "@/service/appointments.service";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GetDoctorsAvailbilityReqDTO } from "@/types/appointmentsService.types";

dayjs.extend(utc);
dayjs.extend(timezone);

function CustomPickersDay(
  props: PickersDayProps<Dayjs> & { highlightedDays?: number[] }
) {
  const {
    highlightedDays = [],
    day,
    outsideCurrentMonth,
    selected,
    ...other
  } = props;

  const isTodayDate = props.day.isSame(dayjs(), "date");

  const isHighlighted =
    !props.outsideCurrentMonth &&
    highlightedDays.indexOf(props.day.date()) >= 0 &&
    !isTodayDate &&
    !selected;

  return (
    <PickersDay
      {...other}
      outsideCurrentMonth={outsideCurrentMonth}
      day={day}
      className={`${pickerStyle.pickersDay} 
    ${isTodayDate ? pickerStyle.today : ""} 
    ${isHighlighted ? pickerStyle.highlighted : ""}
    ${selected ? pickerStyle.selected : ""}`}
    />
  );
}

const CustomDatePicker = (props: CustomDatePickerPropsDTO) => {
  const { date, dateChangeHandler } = props;
  const [disablePrevButton, setDisablePrevButton] = useState<boolean>(false);
  const { convertDateTimeToStoreTimeZone } = useCurrentDateTime();
  const { storeData } = useContext(SideBarContext);

  const [doctorsAvailbilityDays, setDoctorsAvailbilityDays] = React.useState<
    number[]
  >([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const requestAbortController = React.useRef<AbortController | null>(null);
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    if (date?.isValid() && storeData?.StoreOpeningDateTime) {
      const storeOpeningDate = convertDateTimeToStoreTimeZone(
        dayjs(storeData.StoreOpeningDateTime)
      );
      if (
        (storeData?.StoreOpeningDateTime &&
          date?.isSame(storeOpeningDate, "day")) ||
        (date.isBefore(storeOpeningDate, "day") && !disablePrevButton)
      ) {
        setDisablePrevButton(true);
      } else {
        setDisablePrevButton(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, storeData]);

  const todayButtonHandler = () => {
    const currentDate = convertDateTimeToStoreTimeZone(dayjs());
    if (
      storeData?.StoreOpeningDateTime &&
      currentDate?.isBefore(
        dayjs.tz(
          storeData?.StoreOpeningDateTime,
          timezoneConverter(storeData?.TimeZoneCode)
        )
      )
    ) {
      const storeOpeningDate = convertDateTimeToStoreTimeZone(
        dayjs(storeData?.StoreOpeningDateTime)
      );
      dateChangeHandler(storeOpeningDate);
    } else {
      dateChangeHandler(currentDate);
    }
  };

  const prevButtonHandler = () => {
    if (date?.isValid()) {
      const calcualtedDate = date?.subtract(1, "day");
      const storeOpeningDate = convertDateTimeToStoreTimeZone(
        dayjs(storeData?.StoreOpeningDateTime)
      );
      if (
        storeData?.StoreOpeningDateTime &&
        calcualtedDate.isBefore(storeOpeningDate, "day")
      ) {
        // do nothing
      } else {
        dateChangeHandler(calcualtedDate);
      }
    }
  };

  const nextButtonHandler = () => {
    if (date?.isValid()) {
      const calcualtedDate = date.add(1, "day");
      dateChangeHandler(calcualtedDate);
    }
  };

  const onDateChangeHandler = (value: Dayjs | null) => {
    if (value?.isValid) {
      dateChangeHandler(value);
    }
  };

  const getDoctorsAvailabilityInDays = async (date: Dayjs) => {
    const controller = new AbortController();
    if (!storeData || !date) return;

    try {
      const reqData: GetDoctorsAvailbilityReqDTO = {
        StoreId: storeData.Id,
        Month: date.month() + 1,
        Year: date.year(),
      };
      const response = await GetDoctorsAvailbilityDaysInMonth(
        reqData,
        controller
      );
      const { Result } = response.data;
      const doctorAvialbilityDateNumbers = Result.map((item: string) =>
        Number(item.split("/")[1])
      );
      setDoctorsAvailbilityDays(doctorAvialbilityDateNumbers);
    } catch (error: any) {
      //ignore the error if it's caused by `controller.abort`
      if (error.name !== "AbortError") {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    } finally {
      setIsLoading(false);
    }
    requestAbortController.current = controller;
  };

  React.useEffect(() => {
    // abort request on unmount
    return () => requestAbortController.current?.abort();
  }, []);

  const handleMonthChange = (date: Dayjs) => {
    if (requestAbortController.current) {
      // make sure that you are aborting useless requests
      // because it is possible to switch between months pretty quickly
      requestAbortController.current.abort();
    }
    setIsLoading(true);
    setDoctorsAvailbilityDays([]);
    getDoctorsAvailabilityInDays(date);
  };

  return (
    <Box className={styles.customDatePickerComponentWrapper}>
      <Box className={styles.prevButtonWrapper}>
        <IconButton onClick={prevButtonHandler} disabled={disablePrevButton}>
          <Image
            src={prevIcon}
            width={27}
            height={15.25}
            alt="prev-date-icon"
          />
        </IconButton>
      </Box>
      <Box className={styles.datePickerOuterWrapper}>
        <Box className={styles.todayButtonWrapper}>
          <Button className={styles.todayButton} onClick={todayButtonHandler}>
            {CustomDatePickerConstant.TODAY}
          </Button>
        </Box>
        <Box className={styles.datePickerWrapper}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              className={styles.datePicker}
              value={date}
              loading={isLoading}
              onChange={onDateChangeHandler}
              onMonthChange={handleMonthChange}
              onYearChange={handleMonthChange}
              renderLoading={() => <DayCalendarSkeleton />}
              format={APPOINTMENT_RESCHEDULE_DATE_FORMAT.format}
              onOpen={() => handleMonthChange(date)}
              slots={{
                openPickerIcon: () => (
                  <Image
                    src={calendarIcon}
                    width={20}
                    height={20.63}
                    alt="calendar-icon"
                  />
                ),
                day: CustomPickersDay,
              }}
              slotProps={{
                day: {
                  highlightedDays: doctorsAvailbilityDays,
                } as any,
              }}
              disableHighlightToday={true}
              timezone={timezoneConverter(storeData?.TimeZoneCode as string)}
              minDate={dayjs.tz(
                storeData?.StoreOpeningDateTime,
                timezoneConverter(storeData?.TimeZoneCode as string)
              )}
            />
          </LocalizationProvider>
        </Box>
      </Box>
      <Box className={styles.nextButtonWrapper}>
        <IconButton onClick={nextButtonHandler}>
          <Image
            src={nextIcon}
            width={27}
            height={15.25}
            alt="next-date-icon"
          />
        </IconButton>
      </Box>
    </Box>
  );
};

export default CustomDatePicker;
