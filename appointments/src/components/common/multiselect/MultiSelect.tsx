import React from "react";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import styles from "./MultiSelect.module.scss";
import {
  ListDataProps,
  MultiSelectProps,
} from "../../../types/doctorSchedulerSevice.types";
import MultiSlectIcon from "../../../../../assets/Images/icons/icon-multiselect.svg";
import { Checkbox, FormHelperText } from "@mui/material";
import UntickIcon from "../../../../../assets/Images/icons/checkbox-pri.svg";
import TickIcon from "../../../../../assets/Images/icons/checkBox.svg";
import Image from "next/image";

export default function MultiSelect(props: MultiSelectProps) {
  const {
    label,
    list,
    value,
    changeHandler,
    keyName,
    required = false,
    disabled = false,
    placeHolderText = "Select",
    onChange,
    err,
    loading,
  } = props;

  return (
    <div className={styles.autoCompleteContainer}>
      <p>
        {label} <span>{required ? "*" : ""}</span>
      </p>
      <Autocomplete
        loading={loading}
        multiple
        size="small"
        data-testid="multi-select"
        popupIcon={
          <Image
            width={20}
            height={20}
            src={MultiSlectIcon}
            alt="multi-select-icon"
          />
        }
        id={keyName}
        value={value}
        onChange={(event, newValue) => {
          changeHandler(newValue as ListDataProps[], keyName);
        }}
        getOptionDisabled={(option) => {
          if (keyName === "collector" || keyName === "associatedStore") {
            if (value.some((item) => item.Id !== option.Id)) return true;
            else return false;
          } else {
            return false;
          }
        }}
        options={[...list]}
        getOptionLabel={(option) => {
          if (
            keyName === "store" ||
            keyName === "associatedStore" ||
            keyName === "orderStore"
          )
            return option.Code;
          else return option.Description;
        }}
        classes={{ root: styles.paddingForRoot }}
        isOptionEqualToValue={(option, value) => option.Id === value.Id}
        autoFocus={true}
        disabled={disabled}
        renderOption={(props, option, { selected }) => {
          return (
            <li {...props}>
              <Checkbox
                size="small"
                icon={
                  <Image
                    width={20}
                    height={20}
                    src={UntickIcon}
                    alt="icon-untick"
                  />
                }
                checkedIcon={
                  <Image
                    width={20}
                    height={20}
                    src={TickIcon}
                    alt="icon-tick"
                  />
                }
                style={{ marginRight: 8 }}
                checked={selected}
              />
              <span className={styles.multiselectListItem}>
                {keyName === "store" ||
                keyName === "associatedStore" ||
                keyName === "orderStore"
                  ? option.Code
                  : option.Description}
              </span>
            </li>
          );
        }}
        renderTags={(tagValue, getTagProps) =>
          tagValue.map((option, index) => {
            let _valueOpt = "";
            if (keyName === "store") _valueOpt = option.Code;
            else if (keyName === "associatedStore") _valueOpt = option.Code;
            else if (keyName === "orderStore") _valueOpt = option.Code;
            else _valueOpt = option.Description;

            return (
              <Chip
                label={_valueOpt}
                {...getTagProps({ index })}
                disabled={false}
                className={styles.chips}
                key={index}
                size="small"
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={value.length > 0 ? "" : placeHolderText}
            className={`${styles.textInput}`}
            onChange={(e) => {
              if (onChange) {
                onChange(e.target.value);
              }
            }}
            error={Boolean(err?.error)}
          />
        )}
        disableCloseOnSelect
      />
      <FormHelperText className={styles.error} error={Boolean(err?.error)}>
        {err?.error ? err.errorMessage : ""}
      </FormHelperText>
    </div>
  );
}
