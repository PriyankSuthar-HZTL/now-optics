import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { Box } from "@mui/material";

import styles from "./CustomTimePicker.module.scss";
import { CustomTimePickerPropsDTO } from "../../../types/appointments.types";

const CustomTimePicker = (props: CustomTimePickerPropsDTO) => {
  const {
    outerStyle,
    labelStyle,
    label,
    customTimePickerStyle,
    value,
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
          <TimePicker
            value={value}
            className={`${styles.timePickerStyle} ${customTimePickerStyle}`}
            {...rest}
          />
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default CustomTimePicker;
