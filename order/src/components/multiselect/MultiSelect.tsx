import React from "react";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import styles from "./MultiSelect.module.scss";
import { ListDataProps, MultiSelectProps } from '@/types/jobTracking.types'
import MultiSlectIcon from "../../../../assets/Images/icons/icon-multiselect.svg";
import { Checkbox } from "@mui/material";
import UntickIcon from "../../../../assets/Images/icons/checkbox-pri.svg";
import TickIcon from "../../../../assets/Images/icons/checkBox.svg";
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
    open,
    isTextValueDisabled = false,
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
        options={[...list]}
        getOptionLabel={(option) => option.Description}
        classes={{ root: styles.paddingForRoot }}
        isOptionEqualToValue={(option, value) => option.Id === value.Id}
        autoFocus={true}
        disabled={disabled}
        open={open}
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
              {option.Description}
            </li>
          );
        }}
        renderTags={(tagValue, getTagProps) =>
          tagValue.map((option, index) => (
            <Chip
              label={option.Description}
              {...getTagProps({ index })}
              disabled={false}
              className={styles.chips}
              key={index}
              size="small"
            />
          ))
        }
        renderInput={(params) => {
          return (<TextField
            {...params}
            placeholder={value.length > 0 ? "" : placeHolderText}
            className={`${styles.textInput}`}
            onChange={(e) => {
              if (onChange) {
                onChange(e.target.value)
              }
            }}
            disabled={isTextValueDisabled}
            error={Boolean(err?.error)}
            helperText={err?.error ? err.errorMessage : ""}
          />)
        }
        }
        disableCloseOnSelect
      />
    </div>
  );
}
