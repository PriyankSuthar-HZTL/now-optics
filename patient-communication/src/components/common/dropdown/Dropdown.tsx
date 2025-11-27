import React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import styles from "./Dropdown.module.scss";
import { DropdownProps } from "@/types/patientCommunication.types";
import { FormHelperText } from "@mui/material";

export default function Dropdown(props: DropdownProps) {
  const {
    value,
    list,
    showLabel,
    label,
    handleChange,
    width,
    firstItem = "Select",
    error,
    isMandatory = true,
  } = props;

  return (
    <div className={styles.root}>
      <p className={!showLabel ? styles.visibilityHidden : undefined}>
        {label} {isMandatory && <span>*</span>}
      </p>

      <FormControl sx={{ my: 1, width: width || 300 }}>
        <Select
          inputProps={{
            "data-testid": label,
          }}
          className={styles.selectBox}
          displayEmpty
          value={value}
          onChange={handleChange}
          renderValue={(selected) => {
            if (selected === "") {
              return <span className={styles.selectStyle}>{firstItem}</span>;
            }
            return <span className={styles.selectStyle}>{selected}</span>;
          }}
          error={Boolean(error)}
        >
          <MenuItem disabled value="">
            <span className={styles.selectStyle}>{firstItem}</span>
          </MenuItem>
          {list.map(({ Code, Description }) => (
            <MenuItem
              key={Code}
              value={Description}
              classes={{ root: styles.option }}
            >
              {Description}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {error && (
        <FormHelperText
          data-testid="error-message"
          className={styles.errorHelperText}
        >
          {error}
        </FormHelperText>
      )}
    </div>
  );
}
