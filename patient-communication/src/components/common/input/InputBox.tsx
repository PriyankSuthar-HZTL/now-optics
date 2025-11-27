import React from "react";
import TextField from "@mui/material/TextField";
import { InputBoxProps } from "@/types/patientCommunication.types";
import styles from "./InputBox.module.scss";

function InputBox(props: InputBoxProps) {
  return (
    <div className={styles.root}>
      <p className={styles.labelStyle}>
        {props.labelName} <span>{props.required ? "*" : ""}</span>
      </p>
      <TextField
        id={props.id}
        name={props.id}
        placeholder={props.placeHolderName}
        value={props.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          props.handler && props.handler(e);
        }}
        InputProps={{
          classes: {
            root: `${props.disabled && styles.disabledStyle}`,
          },
        }}
        type={props.type}
        style={{ ...props.style }}
        error={Boolean(props.error)}
        helperText={props.error}
        disabled={props.disabled || false}
        className={`${styles.textInput} ${props.error && styles.errorStyle}`}
        inputProps={{
          "data-testid": props.id,
        }}
        multiline={props.multiline}
      />
    </div>
  );
}

export default InputBox;
