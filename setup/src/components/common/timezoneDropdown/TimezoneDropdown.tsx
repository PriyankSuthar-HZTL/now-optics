import React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import styles from "../dropdown/Dropdown.module.scss";
import { DropdownProps, SelectOption } from "@/types/masterSetup.types";

export default function TimezoneDropdown(props: DropdownProps) {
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
  } = props;

  return (
    <div className={styles.root}>
      <p className={!showLabel ? styles.visibilityHidden : undefined}>
        {label} <span>*</span>
      </p>

      <FormControl sx={{ width: width || 300 }}>
        <Select
          inputProps={{
            "data-testid": label,
          }}
          className={
            error
              ? `${styles.selectBox} ${styles.errorSelectBoxBorder}`
              : styles.selectBox
          }
          displayEmpty
          value={value}
          onChange={handleChange}
          renderValue={(selected) => {
            if (selected === "") {
              return <span className={styles.selectStyle}>{firstItem}</span>;
            }
            return <span className={styles.selectStyle}>{selected}</span>;
          }}
        >
          {list?.map(({ Id, Code, Description }: SelectOption) => (
            <MenuItem
              key={Id}
              value={Code}
              classes={{ root: styles.option }}
              onClick={() => selectedData({ Id, Code, Description })}
            >
              {Code}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
