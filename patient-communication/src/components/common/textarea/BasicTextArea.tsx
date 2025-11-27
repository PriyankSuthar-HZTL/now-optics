import React from "react";
import TextField from "@mui/material/TextField";
import { TextAreaProps } from "@/types/patientCommunication.types";
import styles from "./BasicTextArea.module.scss";

function BasicTextArea(props: TextAreaProps) {
  return (
    <div className={styles.root}>
      <p className={styles.labelStyle}>
        {props.labelName}{" "}
        <span data-testid="req">{props.required ? "*" : ""}</span>
      </p>
      <TextField
        id={props.id}
        name={props.id}
        placeholder={props.placeHolderName}
        value={props.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          props.handler && props.handler(e)
        }
        type={props.type}
        sx={{ ...props.style }}
        error={Boolean(props.error)}
        className={`${styles.textInput}`}
        multiline={true}
        rows={props.row}
        inputProps={{
          "data-testid": props.id,
        }}
        helperText={props.error}
      />
    </div>
  );
}

export default BasicTextArea;
