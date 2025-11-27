import {
  MultiSelectFilterStoreCompanyProps,
  SchedulerSetupFilterForm,
} from "@/types/scheduler.types";
import Box from "@mui/material/Box";
import React from "react";
import style from "./MultiSelectFilterStoreCompany.module.scss";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@mui/base";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { SelectOption } from "@/types/Store.types";
import SchedulerMultiSelect from "../SchedulerMultiSelect";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material/Alert";

// By default this component will use for store and company category filter , other allowed filter will be brand, district, and state.
const MultiSelectFilterStoreCompany = (
  props: MultiSelectFilterStoreCompanyProps
) => {
  const { brandFilterUsed, stateFilterUsed, districtFilterUsed } = props;
  const methods = useFormContext();
  const { showSnackBar } = useSnackBar();

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: any
  ) => {
    if (keyName === "storeActionValue") {
      props.setSelectedStore(newValue);
    } else if (keyName === "companyActionValue") {
      props.setSelectedCompany(newValue);
    } else if (keyName === "stateActionValue" && props?.setSelectedState) {
      props.setSelectedState(newValue);
    } else if (keyName === "brandActionValue" && props?.setSelectedBrand) {
      props.setSelectedBrand(newValue);
    } else if (
      keyName === "districtActionValue" &&
      props?.setSelectedDistrict
    ) {
      props.setSelectedDistrict(newValue);
    }
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const checkIfAllFilterIsEmpty = () => {
    let isEmpty = true;
  };

  const handleSubmit = (data: any) => {
    const {
      storeActionValue,
      companyActionValue,
      brandActionValue,
      stateActionValue,
      districtActionValue,
    } = data as SchedulerSetupFilterForm;
    if (
      storeActionValue.length ||
      companyActionValue.length ||
      brandActionValue?.length ||
      stateActionValue?.length ||
      districtActionValue?.length
    ) {
      props.handleSearch(data);
    } else {
      showSnackBar(
        ERROR_MESSAGE.FILTER_ERROR,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  return (
    <div className={style.schSetupCustomFilterWrapper}>
      <Box
        sx={{ width: "100%", display: "flex", alignItems: "center" }}
        component={"form"}
        onSubmit={methods.handleSubmit(handleSubmit)}
      >
        <Controller
          name="companyActionValue"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
              <MultiSelect
                label={
                  <Box component="h1" className={style.filterHeader}>
                    Company
                  </Box>
                }
                changeHandler={handleChangeMultiselectDropDown}
                list={props.companyAction}
                keyName="companyActionValue"
                value={props.selectedCompany}
                err={{
                  error: fieldState.error ? true : false,
                  errorMessage: fieldState.error?.message,
                }}
              />
            </Box>
          )}
        />

        <Controller
          name="storeActionValue"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
              <SchedulerMultiSelect
                displayCode={true}
                label={
                  <Box component="h1" className={style.filterHeader}>
                    Store
                  </Box>
                }
                changeHandler={handleChangeMultiselectDropDown}
                list={props.storeAction}
                keyName="storeActionValue"
                value={props.selectedStore}
                onChange={props.setStoreTextValue}
                err={{
                  error: fieldState.error ? true : false,
                  errorMessage: fieldState.error?.message,
                }}
              />
            </Box>
          )}
        />

        {brandFilterUsed && (
          <Controller
            name="brandActionValue"
            control={methods.control}
            render={({ field, fieldState }) => (
              <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
                <SchedulerMultiSelect
                  displayCode={false}
                  label={
                    <Box component="h1" className={style.filterHeader}>
                      Brand
                    </Box>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={props.brandAction as SelectOption[]}
                  keyName="brandActionValue"
                  value={props.selectedBrand as SelectOption[]}
                  err={{
                    error: fieldState.error ? true : false,
                    errorMessage: fieldState.error?.message,
                  }}
                />
              </Box>
            )}
          />
        )}
        {stateFilterUsed && (
          <Controller
            name="stateActionValue"
            control={methods.control}
            render={({ field, fieldState }) => (
              <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
                <SchedulerMultiSelect
                  displayCode={false}
                  label={
                    <Box component="h1" className={style.filterHeader}>
                      State
                    </Box>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={props.stateAction as SelectOption[]}
                  keyName="stateActionValue"
                  value={props.selectedState as SelectOption[]}
                  err={{
                    error: fieldState.error ? true : false,
                    errorMessage: fieldState.error?.message,
                  }}
                />
              </Box>
            )}
          />
        )}
        {districtFilterUsed && (
          <Controller
            name="districtActionValue"
            control={methods.control}
            render={({ field, fieldState }) => (
              <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
                <SchedulerMultiSelect
                  displayCode={false}
                  label={
                    <Box component="h1" className={style.filterHeader}>
                      District
                    </Box>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={props.districtAction as SelectOption[]}
                  keyName="districtActionValue"
                  value={props.selectedDistrict as SelectOption[]}
                  err={{
                    error: fieldState.error ? true : false,
                    errorMessage: fieldState.error?.message,
                  }}
                />
              </Box>
            )}
          />
        )}

        <Box mr={1} mt={1}>
          <Button type="submit" className={style.schedulerSetupProcessBtn}>
            Search
          </Button>
        </Box>
        <Box mr={1} mt={1}>
          <Button
            className={style.schedulerSetupClearBtn}
            onClick={props.handleClear}
          >
            Clear
          </Button>
        </Box>
      </Box>
    </div>
  );
};

export default MultiSelectFilterStoreCompany;
