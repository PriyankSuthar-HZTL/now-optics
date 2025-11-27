/* eslint-disable react-hooks/exhaustive-deps */
import { Box, IconButton, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import styles from "./WeekDateRangePicker.module.scss";
import Image from "next/image";
import prevIcon from "../../../../assets/Images/icons/prevIcon(datePicker).svg";
import nextIcon from "../../../../assets/Images/icons/nextIcon(datePicker).svg";
import dayjs, { Dayjs } from "dayjs";
import { DOCTOR_SCHEDULER_DATE_FORMAT } from "../../../../host/src/constants/common.constants";
import weekOfYear from "dayjs/plugin/weekOfYear";
import { WeekDateRangePickerPropsDTO } from "../../types/appointments.types";
import { WeekDateRangePickerConstants } from "../../constants/doctorScheduler.constants";
import CustomDateInput from "../common/CustomDateInput/CustomDateInput";
dayjs.extend(weekOfYear);

const WeekDateRangePicker = (props: WeekDateRangePickerPropsDTO) => {
  const {
    startDate,
    setStartDate,
    noOfFutureDaysAllowed,
    noOfPastDaysAllowed,
  } = props;

  const [isHiddenNextButton, setIsHiddenNextButton] = useState<boolean>(false);
  const [isHiddenPrevButton, setIsHiddenPrevButton] = useState<boolean>(false);

  const weekStartDate = dayjs(startDate)
    .day(0)
    .format(`${DOCTOR_SCHEDULER_DATE_FORMAT}`);

  const weekEndDate = dayjs(startDate)
    .day(0)
    .add(6, "day")
    .format(`${DOCTOR_SCHEDULER_DATE_FORMAT}`);

  const prevButtonHandler = () => {
    if (
      startDate?.isValid() &&
      dayjs(startDate)
        .day(0)
        .add(-7, "day")
        .isAfter(dayjs(new Date()).add(-noOfPastDaysAllowed, "day"), "date")
    ) {
      setStartDate(dayjs(startDate).day(0).add(-7, "day"));
    } else if (
      startDate?.isValid() &&
      dayjs(startDate)
        .day(0)
        .add(-7, "day")
        .isSame(dayjs(new Date()).add(-noOfPastDaysAllowed, "day"), "week") &&
      !dayjs(startDate).isSame(
        dayjs(new Date()).add(-noOfPastDaysAllowed, "day"),
        "date"
      )
    ) {
      setStartDate(dayjs(new Date()).add(-noOfPastDaysAllowed, "day"));
    }
  };

  const nextButtonHandler = () => {
    if (
      startDate?.isValid() &&
      dayjs(startDate)
        .day(0)
        .add(7, "day")
        .isBefore(dayjs(new Date()).add(noOfFutureDaysAllowed, "day"), "date")
    ) {
      setStartDate(dayjs(startDate).day(0).add(7, "day"));
    } else if (
      startDate?.isValid() &&
      dayjs(startDate)
        .day(0)
        .add(7, "day")
        .isSame(dayjs(new Date()).add(noOfFutureDaysAllowed, "day"), "week") &&
      !dayjs(startDate).isSame(
        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
        "date"
      )
    ) {
      setStartDate(dayjs(new Date()).add(noOfFutureDaysAllowed, "day"));
    }
  };

  useEffect(() => {
    if (
      startDate?.isValid() &&
      noOfFutureDaysAllowed &&
      dayjs(startDate).isSame(
        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
        "week"
      )
    ) {
      setIsHiddenNextButton(true);
    } else {
      setIsHiddenNextButton(false);
    }
    if (
      startDate?.isValid() &&
      noOfPastDaysAllowed &&
      dayjs(startDate).isSame(
        dayjs(new Date()).add(-noOfPastDaysAllowed, "day"),
        "week"
      )
    ) {
      setIsHiddenPrevButton(true);
    } else {
      setIsHiddenPrevButton(false);
    }
  }, [startDate, noOfFutureDaysAllowed, noOfPastDaysAllowed]);

  return (
    <Box className={styles.weekDateRangeWrapper}>
      <Box>
        <Box className={styles.prevButtonWrapper}>
          <IconButton
            onClick={prevButtonHandler}
            className={isHiddenPrevButton ? styles.hideButton : ""}
          >
            <Image
              src={prevIcon}
              width={27}
              height={15.25}
              alt="prev-date-icon"
            />
          </IconButton>
        </Box>
        <Box className={styles.dateTextWrapper}>
          <Box className={styles.weekNumberWrapper}>
            <Typography component={"span"}>{`${
              WeekDateRangePickerConstants.WEEK
            } ${dayjs(startDate).week()}`}</Typography>
            <CustomDateInput
              customDatePickerStyle={styles.weekRangePickerStyle}
              value={startDate}
              minDate={dayjs(new Date()).add(-noOfPastDaysAllowed, "day")}
              maxDate={dayjs(new Date()).add(noOfFutureDaysAllowed, "day")}
              onChange={(date: Dayjs) => {
                setStartDate(date);
              }}
              format={DOCTOR_SCHEDULER_DATE_FORMAT}
            />
          </Box>
          <Box className={styles.dateWrapper}>
            <Box className={styles.weekStartDateWrapper}>
              <Typography>{weekStartDate}</Typography>
            </Box>
            <Box className={styles.dateSeprator}>
              <Typography>{`-`}</Typography>
            </Box>
            <Box className={styles.weekEndDateWrapper}>
              <Typography>{weekEndDate}</Typography>
            </Box>
          </Box>
        </Box>
        <Box className={styles.nextButtonWrapper}>
          <IconButton
            onClick={nextButtonHandler}
            className={isHiddenNextButton ? styles.hideButton : ""}
          >
            <Image
              src={nextIcon}
              width={27}
              height={15.25}
              alt="next-date-icon"
            />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default WeekDateRangePicker;
