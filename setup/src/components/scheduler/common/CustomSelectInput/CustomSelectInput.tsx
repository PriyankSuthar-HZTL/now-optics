import * as React from "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { Box } from "@mui/material";
import styles from "./CustomSelectInput.module.scss";
import {
  CustomSelectDTO,
  MenuItemDTO,
} from "../../../../types/scheduler.types";
import arrowDown1 from "../../../../../../assets/Images/icons/arrow-down.svg";

import Image from "next/image";
import { forwardRef } from "react";

function CustomSelectInput(
  props: Omit<CustomSelectDTO, "ref">,
  ref: React.ForwardedRef<HTMLSelectElement>
) {
  const {
    items,
    outerStyle,
    labelStyle,
    label,
    placeHolder,
    defaultValue,
    disabled,
    value,
    onChange,
    onClose,
    error,
    ...rest
  } = props;

  return (
    <>
      <FormControl
        fullWidth
        className={`${styles.customSchedulerSelectInputWrapper} ${outerStyle} `}
        error={!!error}
      >
        {label ? (
          <Box className={styles.customSelectLabelWrapper}>
            <label className={`${styles.customSelectLabel} ${labelStyle} `}>
              {label}
            </label>
          </Box>
        ) : null}
        <Select
          label={""}
          className={`${styles.customSelectField} ${props.customselectclass}`}
          placeholder={placeHolder}
          displayEmpty
          input={
            <OutlinedInput
              className={`${styles.customSelectoutlinedInput} ${
                disabled ? styles.disabled : ""
              }`}
            />
          }
          IconComponent={(props) => (
            <Image
              src={arrowDown1}
              width={12}
              height={7}
              alt={"arrow-down"}
              className={styles.selectIconStyle}
              {...props}
            />
          )}
          inputProps={{ "aria-label": `${label}` }}
          value={value}
          onChange={onChange}
          onClose={onClose}
          disabled={disabled}
          ref={ref}
          {...rest}
        >
          <MenuItem
            key={"select"}
            value={""}
            className={`${styles.menuItemListItem} ${props.custommenuliststyle}`}
            disabled
          >
            Select
          </MenuItem>
          {items?.map((item: MenuItemDTO) => (
            <MenuItem
              key={item.value}
              value={item.value}
              className={`${styles.menuItemListItem} ${props.custommenuliststyle}`}
            >
              {item.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </>
  );
}

export default forwardRef(CustomSelectInput);
