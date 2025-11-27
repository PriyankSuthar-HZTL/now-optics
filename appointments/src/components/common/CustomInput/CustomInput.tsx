import { CustomInputDTO } from "../../../types/appointments.types";
import { Box, InputAdornment, TextField } from "@mui/material";
import React, { ForwardedRef } from "react";
import styles from "./CustomInput.module.scss";
import { forwardRef } from "react";

function CustomInput(
  props: CustomInputDTO,
  ref: ForwardedRef<HTMLInputElement>
) {
  const {
    outerStyle,
    labelStyle,
    label,
    type,
    placeHolder,
    defaultValue,
    disabled,
    endAdornment,
    startAdornment,
    readOnly,
    ...rest
  } = props;

  return (
    <>
      <Box
        className={`${styles.customSchedulerInputFieldWrapper} ${outerStyle}`}
      >
        <Box className={styles.customInputLabelWrapper}>
          <label className={`${styles.customInputLabel} ${labelStyle}`}>
            {label}
          </label>
        </Box>
        <Box className={styles.customInputFieldWrapper}>
          <TextField
            fullWidth
            type={type}
            placeholder={placeHolder}
            defaultValue={defaultValue}
            disabled={disabled}
            InputProps={{
              endAdornment: endAdornment ? (
                <InputAdornment position="end">{endAdornment}</InputAdornment>
              ) : null,
              startAdornment: startAdornment ? (
                <InputAdornment position="start">
                  {startAdornment}
                </InputAdornment>
              ) : null,
              readOnly: readOnly,
            }}
            {...rest}
          />
        </Box>
      </Box>
    </>
  );
}

export default forwardRef(CustomInput);
