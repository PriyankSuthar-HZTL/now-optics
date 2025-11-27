import React from "react";
import Image from "next/image";
import { Autocomplete, Chip, Grid, InputLabel, TextField } from "@mui/material";
import MultiSlectIcon from "../../../../../assets/Images/icons/arrowDownIconFilled.svg";
import multiselectStyles from "./Autocomplete.module.scss";
import { AutocompleteCompProps } from "@/types/common.types";
import BasicTooltip from "../tooltip/Tooltip";

function AutocompleteComponent(props: AutocompleteCompProps) {
  const {
    loading,
    storeInputValue,
    store,
    handleChangeMultiselectDropDown,
    handleStoreInputChange,
    options,
    gridSize,
    hasError,
    setStore,
  } = props;

  return (
    <Grid item sm={gridSize}>
      <div className={multiselectStyles.autoCompleteContainer}>
        <InputLabel className={multiselectStyles.inputLabel} htmlFor="store" size='small'>
          Store{" "}
          <BasicTooltip
            message="Please note that if no specific store is selected, it will be considered as all stores selected by default. "
            style={{ transform: "scale(0.7)", marginLeft: "-5px" }}
          />
        </InputLabel>

        <Autocomplete
          data-testid="multi-select-store"
          popupIcon={
            <Image
              src={MultiSlectIcon}
              alt="multi-select-icon"
              width={8}
              height={8}
            />
          }
          loading={loading}
          id={"store"}
          inputValue={storeInputValue}
          value={store}
          options={options}
          onChange={(__, newValue) => {
            if (newValue) {
              handleChangeMultiselectDropDown(newValue, "store");
            }else{
              setStore(null)
              handleChangeMultiselectDropDown({Id:0,Code:'',Description:''}, "store");
            }
          }}
          onInputChange={handleStoreInputChange}
          getOptionLabel={(option) => option.Code}
          classes={{ root: multiselectStyles.paddingForRoot }}
          renderOption={(props, option, { selected }) => (
            <li {...props}>{option.Code}</li>
          )}
          filterOptions={(options, state) => {
            return options;
          }}
          size="small"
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
              onChange={() => { setStore(null) }}
              placeholder={"All Store Selected"}
              className={`${multiselectStyles.textInput}`}
              error={hasError}
              size="small"
            />
          )}
          blurOnSelect
          disableCloseOnSelect
        />
      </div>
    </Grid>
  );
}

export default AutocompleteComponent;
