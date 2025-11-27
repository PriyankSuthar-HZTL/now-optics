import React from "react";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import style from "../input/Input.module.scss";
import dayjs from "dayjs";

interface DatePickerProps {
  value: dayjs.Dayjs | null;
  onChange: (date: dayjs.Dayjs | null) => void;
  disabled: boolean;
  error: boolean;
  helperText: string;
}

function DatePickerComponent(props: DatePickerProps) {
  const { value, onChange, disabled, error, helperText } = props;
  return (
    <div>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DesktopDatePicker
          className={`${style.textInput} ${style.datePicker}`}
          value={value}
          onChange={onChange}
          slotProps={{
            textField: {
              size: "small",
              inputProps: {
                "data-testid": "startDate",
              },
              error: error,
              helperText: helperText,
            },
          }}
          disabled={disabled}
        />
      </LocalizationProvider>
    </div>
  );
}

export default DatePickerComponent;
