import { DateInputProps } from "@/types/packingSlip.types";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Dayjs } from "dayjs";
import Image from "next/image";
import { FunctionComponent } from "react";
import ErrorIcon from "../../../../../assets/Images/icons/error.svg";
import styles from "./DateInput.module.scss";
import { DATE_FORMAT } from "@root/host/src/constants/common.constants";

const DateInput: FunctionComponent<DateInputProps> = ({
  error,
  errorText,
  required,
  label,
  labelClassName,
  sx,
  className,
  value,
  disabled,
  disablePast,
  disableFuture,
  onChange,
  fullWidth = false,
  readOnly = false,
  minDate,
  maxDate,
  placeholder,
  disabledKeyboard,
  hideErrorIcon,
}) => {
  return (
    <div className={`${styles.inputContainer} ${className} `}>
      <label className={`${styles.label} ${labelClassName}`}>
        {label} {required ? "*" : ""}
      </label>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DesktopDatePicker<Dayjs>
          className={`${styles.textInput} ${styles.datePicker}`}
          readOnly={readOnly}
          value={value}
          disablePast={disablePast}
          disableFuture={disableFuture}
          disabled={disabled}
          onChange={onChange}
          minDate={minDate}
          maxDate={maxDate}
          slotProps={{
            textField: {
              fullWidth,
              sx,
              onBeforeInput: (e) => {
                if (disabledKeyboard) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              },
              error: error,
              placeholder: placeholder || DATE_FORMAT,
              InputProps: {
                readOnly: true,
                "aria-label": "date-input",
                classes: {
                  root: `${styles.root} ${disabled && styles.disabledInput}`,
                  error: error ? styles.inputError : "",
                },
              },
            },
          }}
        />
      </LocalizationProvider>
      {error ? (
        <div className={styles.errorContainer}>
          {!hideErrorIcon && (
            <Image alt="error-icon" src={ErrorIcon} width={20} height={20} />
          )}
          <span className={styles.errorText}>{errorText}</span>
        </div>
      ) : null}
    </div>
  );
};

export default DateInput;
