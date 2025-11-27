import {
  LocalizationProvider,
  DesktopDatePicker,
  MobileDatePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Image from "next/image";
import React from "react";
import calendarIcon from "../../../../../../assets/Images/icons/calendar.svg";
import styles from "./CustomDateInput.module.scss";
import { Box } from "@mui/material";
import { CustomDateInputDTO } from "../../../../types/scheduler.types";

const CustomDateInput = (props: CustomDateInputDTO) => {
  const {
    outerStyle,
    labelStyle,
    label,
    customDatePickerStyle,
    typeOfPicker,
    ...rest
  } = props;

  let picker = (
    <>
      <DesktopDatePicker
        className={`${styles.datePickerStyle} ${customDatePickerStyle}`}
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
        {...rest}
      />
    </>
  );
  if (!!typeOfPicker && typeOfPicker === "mobile") {
    picker = (
      <>
        <MobileDatePicker
          className={`${styles.datePickerStyle} ${customDatePickerStyle}`}
          // disableOpenPicker={true}
          {...rest}
        />
      </>
    );
  }

  return (
    <Box className={`${styles.customSchedulerInputFieldWrapper} ${outerStyle}`}>
      <Box className={styles.customInputLabelWrapper}>
        <label className={`${styles.customInputLabel} ${labelStyle}`}>
          {label}
        </label>
      </Box>
      <Box className={styles.customInputFieldWrapper}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          {picker}
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default CustomDateInput;
