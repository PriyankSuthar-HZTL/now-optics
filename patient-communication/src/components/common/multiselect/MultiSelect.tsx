import React from "react";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import styles from "./MultiSelect.module.scss";
import { MultiSelectProps } from "@/types/patientCommunication.types";
import MultiSlectIcon from "../../../../../assets/Images/icons/icon-multiselect.svg";
import { Checkbox } from "@mui/material";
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
    error,
    disabled = false,
  } = props;

  return (
    <div className={styles.autoCompleteContainer}>
      <p data-testid="label">
        {label} <span>{required ? "*" : ""}</span>
      </p>
      <Autocomplete
        multiple
        data-testid="multi-select"
        popupIcon={
          <Image
            src={MultiSlectIcon}
            alt="multi-select-icon"
            width={24}
            height={24}
          />
        }
        id={keyName}
        value={value}
        onChange={(event, newValue) => {
          changeHandler(newValue, keyName);
        }}
        options={list}
        getOptionLabel={(option) => option?.Description}
        classes={{
          root: styles.paddingForRoot,
          popupIndicator: styles.paddingForPopupIndicator,
        }}
        renderOption={(props, option, { selected }) => (
          <li data-testid="list-of-multi-select" {...props}>
            <Checkbox
              icon={
                <Image
                  src={UntickIcon}
                  alt="icon-untick"
                  width={16}
                  height={19}
                />
              }
              checkedIcon={
                <Image src={TickIcon} alt="icon-tick" width={16} height={16} />
              }
              style={{ marginRight: 8 }}
              checked={selected}
            />
            <span className={styles.multiselectListItem}>
              {option?.Description}
            </span>
          </li>
        )}
        renderTags={(tagValue, getTagProps) =>
          tagValue.map((option, index) => (
            <Chip
              label={option?.Description}
              {...getTagProps({ index })}
              disabled={false}
              className={styles.chips}
              key={index}
            />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={value.length > 0 ? "" : "Select"}
            className={`${styles.textInput}`}
            error={Boolean(error)}
            helperText={error}
          />
        )}
        isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
        disableCloseOnSelect
        disabled={disabled}
      />
    </div>
  );
}
