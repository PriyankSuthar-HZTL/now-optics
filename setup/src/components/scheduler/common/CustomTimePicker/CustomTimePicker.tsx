import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { Box, InputLabel } from "@mui/material";

import styles from "./CustomTimePicker.module.scss";
import { CustomTimePickerPropsDTO } from "../../../../types/scheduler.types";

const CustomTimePicker = (props: CustomTimePickerPropsDTO) => {
  const {
    outerStyle,
    labelStyle,
    label,
    customTimePickerStyle,
    value,
    errorStyle,
    ...rest
  } = props;

  return (
    <Box className={styles.customSchedulerInputFieldWrapper}>
      <Box className={styles.customInputLabelWrapper}>
        <InputLabel className={`${styles.customInputLabel}`}>
          {label}
        </InputLabel>
      </Box>
      <Box className={styles.formGroup}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <TimePicker
            value={value}
            className={`${styles.timePickerStyle} ${styles.textInput} ${errorStyle ? styles.customTimePickerStyle : ''}`}
            {...rest}
          />
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default CustomTimePicker;
