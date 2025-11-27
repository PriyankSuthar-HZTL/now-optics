import React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import styles from "./Dropdown.module.scss";
import { DropdownProps, SelectOption } from "@/types/masterSetup.types";

export default function Dropdown(props: DropdownProps) {
  const {
    value,
    list,
    showLabel,
    label,
    handleChange,
    width,
    firstItem = "Select",
    selectedData,
    error,
    isRequired = true,
  } = props;

  return (
    <div className={styles.root}>
      <p className={!showLabel ? styles.visibilityHidden : undefined}>
        {label} {isRequired && <span>*</span>}
      </p>

      <FormControl sx={{ width: width || 300 }}>
        <Select
          inputProps={{
            "data-testid": label,
          }}
          className={error ? `${styles.selectBox} ${styles.errorSelectBoxBorder}` : styles.selectBox}
          displayEmpty
          value={value}
          onChange={handleChange}
          renderValue={(selected) => {
            if (selected === "") {
              return <span className={styles.selectFirstItemStyle}>{firstItem}</span>;
            }
            return <span className={styles.selectStyle}>{selected}</span>;
          }}
        >
          {list?.map(({ Id, Code, Description }: SelectOption) => (
            <MenuItem
              key={Id}
              value={Description}
              classes={{ root: styles.option }}
              onClick={() => selectedData({ Id, Code, Description })}
            >
              {Description}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
