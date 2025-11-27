import React from "react";
import { TextField } from "@mui/material";
import style from "./Input.module.scss";

interface InputProps {
  id: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type: string;
  errorMsg: string;
  isRequired: boolean;
  isDisabled?: boolean;
  width?: string;
  value: string;
}

function Input(props: InputProps) {
  const {
    id,
    placeholder,
    onChange,
    type,
    errorMsg,
    isRequired,
    isDisabled = false,
    width,
    value,
  } = props;
  return (
    <TextField
      margin="normal"
      required={isRequired}
      fullWidth
      id={id}
      placeholder={placeholder}
      name={id}
      type={type}
      value={value}
      className={style.textInput}
      disabled={isDisabled}
      error={Boolean(errorMsg)}
      size="small"
      data-testid={`input-${id}`}
      helperText={errorMsg}
      sx={{ width: width }}
      onChange={onChange}
    />
  );
}

export default Input;
