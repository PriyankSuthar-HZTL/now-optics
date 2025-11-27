import TextField from "@mui/material/TextField";
import styles from "./Input.module.scss";
import { forwardRef } from "react";
import Image from "next/image";
import ErrorIcon from "../../../../../assets/Images/icons/error.svg";
import { InputProps } from "@/types/BaseInput.types";

type Ref = HTMLDivElement | any;

const Input = forwardRef<Ref, InputProps>(
  (
    {
      label,
      labelClassName,
      error = false,
      placeholder,
      required,
      errorText = "",
      sx,
      className,
      value,
      onChange,
      disabled,
      disableStyle,
      name,
      helperText,
      maxLength,
      type,
      onInput,
      onWheel,
      pattern,
      autoFocus,
      multiline,
    },
    ref
  ) => {
    return (
      <div className={`${styles.inputContainer} ${className}`}>
        {label && (
          <label className={`${styles.label} ${labelClassName}`}>
            {label} {required ? "*" : ""}
          </label>
        )}
        <TextField
          sx={sx}
          error
          type={type}
          name={name}
          fullWidth
          autoFocus={autoFocus}
          placeholder={placeholder}
          InputProps={{
            classes: {
              root: `${styles.input}${
                disableStyle ? ` ${styles.disabled}` : ""
              }`,
              error: error ? styles.inputError : "",
            },
          }}
          inputProps={{
            maxLength: maxLength,
            pattern: pattern ? pattern : "",
          }}
          onInput={onInput}
          value={value}
          onChange={onChange}
          disabled={disabled}
          helperText={error && helperText}
          onWheel={onWheel}
          inputRef={ref}
          multiline={multiline}
        />
        {error && errorText ? (
          <div className={styles.errorContainer}>
            <Image alt="error-icon" src={ErrorIcon} width={20} height={20} />
            <span className={styles.errorText}>{errorText}</span>
          </div>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
