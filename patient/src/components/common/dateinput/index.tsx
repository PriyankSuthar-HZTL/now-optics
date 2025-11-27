import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import styles from "./DateInput.module.scss";
import { FunctionComponent } from "react";
import { DateInputProps } from "@/types/BaseInput.types";
import { DesktopDatePicker } from "@mui/x-date-pickers";

const DateInput: FunctionComponent<DateInputProps> = ({
  error = false,
  errorText,
  required,
  label,
  labelClassName,
  sx,
  className,
  value,
  disabled,
  onChange = () => null,
  minDate,
  maxDate,
  helperText,
}) => {
  return (
    <div className={styles.patientDateInput}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div className={`${styles.inputContainer} ${className} `}>
          <label className={`${styles.label} ${labelClassName}`}>
            {label} {required ? "*" : ""}
          </label>
          <DesktopDatePicker
            value={value}
            disabled={disabled}
            onChange={(e) => onChange(e)}
            minDate={minDate}
            maxDate={maxDate}
            slotProps={{
              textField: {
                sx,
                fullWidth: true,
                InputProps: {
                  classes: {
                    root: `${styles.input} ${disabled && styles.disabledInput}`,
                    error: error ? styles.inputError : "",
                  },
                },
                error: error,
                helperText: error && helperText,
              },
            }}
          />
          {error && errorText ? (
            <div className={styles.errorContainer}>
              <p className={styles.errorText}>{errorText}</p>
            </div>
          ) : null}
        </div>
      </LocalizationProvider>
    </div>
  );
};

export default DateInput;
