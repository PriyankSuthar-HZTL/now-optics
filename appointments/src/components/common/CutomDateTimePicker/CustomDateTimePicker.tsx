import * as React from "react";
import { Box } from "@mui/material";
import styles from "./CustomDateTimePicker.module.scss";
import { CustomTimePickerPropsDTO } from "../../../types/appointments.types";
import calendarIcon from "../../../../../assets/Images/icons/calendar.svg";
import Image from "next/image";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

const CustomDateTimePicker = (props: CustomTimePickerPropsDTO) => {
  const {
    outerStyle,
    labelStyle,
    label,
    customTimePickerStyle,
    value,
    format,
    disabled,
    onChange,
    minutesStep,
    maxTime,
    minTime,
    timezone,
    ...rest
  } = props;

  return (
    <Box className={`${styles.customSchedulerInputFieldWrapper} ${outerStyle}`}>
      <Box className={styles.customInputLabelWrapper}>
        <label className={`${styles.customInputLabel} ${labelStyle}`}>
          {label}
        </label>
      </Box>
      <Box className={styles.customInputFieldWrapper}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePicker
            value={value}
            format={format}
            disabled={disabled}
            onChange={onChange}
            className={`${styles.timePickerStyle} ${customTimePickerStyle} ${
              props.disabled ? styles.disabled : ""
            }`}
            views={["year", "month", "day", "hours", "minutes"]}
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
            minutesStep={minutesStep ? minutesStep : 1}
            {...rest}
          />
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default CustomDateTimePicker;
