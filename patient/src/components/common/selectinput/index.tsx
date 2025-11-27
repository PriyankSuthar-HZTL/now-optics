import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { FunctionComponent } from "react";
import styles from "./SelectInput.module.scss";
import Image from "next/image";
import ErrorIcon from "../../../../../assets/Images/icons/error.svg";
import { SelectInputProps } from "@/types/BaseInput.types";

const SelectInput: FunctionComponent<SelectInputProps> = ({
  label,
  required,
  error = false,
  errorText,
  sx,
  placeholder,
  options,
  value,
  className,
  disabled,
  helperText,
  disableStyle,
  renderValue,
  onChange = () => null,
}) => {
  return (
    <div className={`${styles.inputContainer} ${className}`}>
      <label className={styles.label}>
        {label} {required ? "*" : ""}
      </label>
      <Select
        onChange={(e) => onChange(e)}
        fullWidth
        value={value}
        className={`${styles.input} ${error && styles.inputError} ${
          disabled && styles.disabled
        }`}
        error={error}
        sx={sx}
        disabled={disabled}
        displayEmpty
        inputProps={{
          classes: {
            icon: styles.icon,
          },
          error: error,
        }}
        renderValue={renderValue}
        MenuProps={{
          style: {
            zIndex: 2002
          }
        }}
      >
        {placeholder && (
          <MenuItem disabled value="">
            {placeholder}
          </MenuItem>
        )}
        {options.map(({ value, label, disabled = false }, index) => {
          return (
            <MenuItem key={index} value={value} disabled={disabled}>
              {label}
            </MenuItem>
          );
        })}
      </Select>
      {error && errorText ? (
        <div className={styles.errorContainer}>
          {errorText && (
            <Image alt="error-icon" src={ErrorIcon} width={20} height={20} />
          )}{" "}
          <span className={styles.errorText}>{errorText}</span>
        </div>
      ) : null}
    </div>
  );
};

export default SelectInput;
