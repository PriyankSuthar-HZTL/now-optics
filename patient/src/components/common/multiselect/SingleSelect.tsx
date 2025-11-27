import React from "react";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import styles from "./MultiSelect.module.scss";
import { ListDataProps, SingleSelectProps } from '@/types/exchangeMenu.types'

export default function SingleSelect(props: SingleSelectProps) {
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
      {label !== undefined ? <p>
        {label} <span>{required ? "*" : ""}</span>
      </p> : null}
      <Autocomplete
        loading={loading}

        size="small"
        data-testid="multi-select"

        id={keyName}
        value={value === undefined || value === null ? null : value}
        onChange={(event, newValue, reason) => {
          changeHandler(newValue as ListDataProps, keyName);
        }}
        options={list?.map((option) => option)}
        getOptionLabel={(option: any) => {
          if (keyName === 'store')
            return option.Code
          else if (keyName === 'barcode')
            return option.VariantNumber
          else
            return option.Description
        }}
        classes={{ root: styles.paddingForRoot }}
        isOptionEqualToValue={(option, value) => option.Id === value.Id}
        autoFocus={true}
        disabled={disabled}
        renderOption={(props, option, { selected }) => {
          let _valueOpt = ''
          if (keyName === 'store')
            _valueOpt = option.Code
          else if (keyName === 'barcode')
            _valueOpt = option.ProductName || ''
          else
            _valueOpt = option.Description
          return (
            <li {...props} >

              <span className={styles.multiselectListItem}>{_valueOpt}</span>
            </li>
          );
        }}
        renderTags={(tagValue, getTagProps) => {
          if (keyName === 'barcode') {

            return tagValue.map((option, index) => (
              <Chip
                label={option.VariantNumber}
                {...getTagProps({ index })}
                disabled={false}
                className={styles.chips}
                key={index}
                size="small"
              />
            ))

          } else {
            return tagValue.map((option, index) => (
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
        }
        }
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={placeHolderText}
            className={`${styles.textInput}`}
            onChange={(e) => {
              if (onChange) {
                onChange(e.target.value)
              }
            }}
            error={Boolean(err?.error)}
            helperText={err?.error ? err.errorMessage : ""}
          />
        )}

      />
    </div>
  );
}
