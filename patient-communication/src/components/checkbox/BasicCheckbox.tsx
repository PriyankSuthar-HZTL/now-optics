import React from "react";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { BasicCheckboxProps } from "@/types/patientCommunication.types";
import styles from "./BasicCheckbox.module.scss";

function BasicCheckbox(props: BasicCheckboxProps) {
  const { checked, setChecked, handleChange, color, label } = props;

  return (
    <FormControlLabel
      className={styles.checkboxContainer}
      control={
        <Checkbox
          sx={{ color: color ? `${color} !important` : undefined }}
          className={styles.checkboxStyle}
          checked={checked}
          onChange={handleChange}
          inputProps={{ "aria-label": "controlled" }}
        />
      }
      label={label}
    />
  );
}

export default BasicCheckbox;
