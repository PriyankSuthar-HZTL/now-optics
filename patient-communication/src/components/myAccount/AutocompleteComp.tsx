import {
  Autocomplete,
  Checkbox,
  Chip,
  Grid,
  TextField,
} from "@mui/material";
import React from "react";
import MultiSlectIcon from "../../../../assets/Images/icons/icon-multiselect.svg";
import UntickIcon from "../../../../assets/Images/icons/checkbox-pri.svg";
import TickIcon from "../../../../assets/Images/icons/checkBox.svg";
import multiselectStyles from "../common/multiselect/MultiSelect.module.scss";
import { AutocompleteCompProps } from "@/types/patientCommunication.types";
import Image from "next/image";

function AutocompleteComp(props: AutocompleteCompProps) {
  const {
    loading,
    storeInputValue,
    store,
    handleChangeMultiselectDropDown,
    handleStoreInputChange,
    options,
    gridSize,
  } = props;

  return (
    <Grid item sm={gridSize}>
      <div className={multiselectStyles.autoCompleteContainer}>
        <p data-testid="label">Store</p>
        <Autocomplete
          multiple
          data-testid="multi-select-store"
          popupIcon={
            <Image
              src={MultiSlectIcon}
              alt="multi-select-icon"
              width={24}
              height={24}
            />
          }
          loading={loading}
          id={"store"}
          inputValue={storeInputValue}
          value={store}
          options={options}
          onChange={(__, newValue) => {
            handleChangeMultiselectDropDown(newValue, "store");
          }}
          onInputChange={handleStoreInputChange}
          getOptionLabel={(option) => option.Code}
          classes={{
            root: multiselectStyles.paddingForRoot,
            popupIndicator: multiselectStyles.paddingForPopupIndicator,
          }}
          renderOption={(props, option, { selected }) => {
            return (
              <li {...props}>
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
                    <Image
                      src={TickIcon}
                      alt="icon-tick"
                      width={16}
                      height={16}
                    />
                  }
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                <span className={multiselectStyles.multiselectListItem}>
                  {option.Code}
                </span>
              </li>
            );
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue.map((option, index) => (
              <Chip
                label={option.Code}
                {...getTagProps({ index })}
                disabled={false}
                className={multiselectStyles.chips}
                key={index}
              />
            ))
          }
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={store.length > 0 ? "" : "Select"}
              className={`${multiselectStyles.textInput}`}
            />
          )}
          isOptionEqualToValue={(option, value) => option.Id === value.Id}
          disableCloseOnSelect
          className={multiselectStyles.customautocomplete}
        />
      </div>
    </Grid>
  );
}

export default AutocompleteComp;
