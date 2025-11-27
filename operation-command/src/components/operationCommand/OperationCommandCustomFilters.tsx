import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  IconButton,
  InputBase,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import style from "./OperationCommand.module.scss";
import searchIcon from "@root/assets/Images/icons/searchIcon.svg";
import Image from "next/image";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import {
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE ,
} from "@root/host/src/constants/common.constants";
import { Controller, useFormContext } from "react-hook-form";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { OperationCommandCustomFilterProp } from "@/types/operationCommand.types";
import { OperationCommandSearchForm } from "@/types/closing.types";
import MultiSelect from "../common/multiselect/MultiSelect";
import { DropDownActionDTO } from "@/types/operationProcess.types";

function OperationCommandCustomFilters(
  props: OperationCommandCustomFilterProp
) {
  const methods = useFormContext();
  const selectedFilterCode = methods.watch("dateFilterCode");

  const [isShowFilter] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.FILTERS,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();

  const [disabledFromDate, setDisabledFromDate] = useState<Dayjs | null>(null);
  const [disabledToDate, setDisabledToDate] = useState<Dayjs | null>(null);
  const [previousOrderStatus, setPreviousOrderStatus] = useState<DropDownActionDTO[]>([])

  const filterMinDate = new Date(
    dayjs().year() - 54,
    dayjs().month(),
    dayjs().date()
  );

  useEffect(() => {
    if (props.viewToDate) {
      setDisabledFromDate(dayjs(props.viewToDate).subtract(6, "month"));
    } else {
      setDisabledFromDate(dayjs(filterMinDate));
    }
  }, [props.viewToDate]);

  useEffect(() => {
    if (props.viewFromDate) {
      setDisabledToDate(dayjs(props.viewFromDate).add(6, "month"));
    } else {
      setDisabledToDate(dayjs());
    }
  }, [props.viewFromDate]);
  const shouldDisableFromDate = (day: Dayjs) => {
    return day.isBefore(disabledFromDate, "day");
  };
  const shouldDisableToDate = (day: Dayjs) => {
    return day.isAfter(disabledToDate, "day");
  };


  const registerFormValidation = () => {
    methods.register("searchTerm", {
      validate: (value) => {
      return  !isNaN(Number(value.trim()))
      },
    });

    methods.register("viewFromDate", {
      validate: (data) => {
        const dateFilterCode = methods.getValues('dateFilterCode');
        if(dateFilterCode !== 'CD') {
          return true
        } else {
          return data ? dayjs(data).isValid() : true;
        }
      },
    });

    methods.register("viewToDate", {
      validate: (data) => {
          const dateFilterCode = methods.getValues('dateFilterCode');
        if(dateFilterCode !== 'CD') {
          return true
        } else {
          return data ? dayjs(data).isValid() : true;
        }
      },
    });

    methods.register("dateFilterCode", {
      onChange: (event) => {
        const selectedFilterCode = event.target.value;
        if (selectedFilterCode === 'CD') {
          props.setShowDateRange(true)
        } else {
          props.setShowDateRange(false)
        }
      },
    })
  };

  useEffect(() => {
    registerFormValidation();

  }, []);

  React.useEffect(() => {
    if (selectedFilterCode === 'CD') {
      props.setShowDateRange(true);
    } else {
      props.setShowDateRange(false);
    }
  }, [selectedFilterCode]);

  const handleFilterBySearchTerm = () => {
    if (!methods.getFieldState("searchTerm").invalid && methods.getValues("searchTerm")) {
      props.handleBySearchTerm(methods.getValues("searchTerm"));
    } else {
      showSnackBar(
        ERROR_MESSAGE.OCC_SEARCH,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleSubmit = (data: any) => {
    if (data.dateFilterCode === 'CD') {

      if (data.viewFromDate && data.viewToDate) {
        const isValidDateRange =
          dayjs(data.viewFromDate).isBefore(dayjs(data.viewToDate)) ||
          dayjs(data.viewFromDate).isSame(dayjs(data.viewToDate));
        if (isValidDateRange) {
          props.handleSearch(data);
        } else {
          showSnackBar(
            ERROR_MESSAGE.OCC_INVALID_DATE_RANGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      } else {
        showSnackBar(
          ERROR_MESSAGE.OCC_INVALID_DATE_RANGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }

    } else {

      const formData = data as OperationCommandSearchForm;
      if (
        formData.searchTerm ||
        formData.orderStatusActionValue.length ||
        formData.pendingStoreLabActionValue ||
        formData.storeLabActionValue ||
        formData.dateFilterCode) {
        props.handleSearch(data);
      } else {
        if (previousOrderStatus && previousOrderStatus.length > 0) {
          props.handleSearchTermClear()
        } else {
          showSnackBar(
            ERROR_MESSAGE.FILTER_ERROR,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );

        }
      }

    }

  };

  const handleChangeMultiselectDropDown = (
    newValue: DropDownActionDTO[],
    keyName: any
  ) => {
    if (props.selectedOrderStatus) {
      setPreviousOrderStatus(props.selectedOrderStatus)
    }
    props.setSelectedOrderStatus(newValue)
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const storeLabAndStoreFilterControll = () => <>
    <Controller
      name="storeLabActionValue"
      control={methods.control}
      render={({ field, fieldState }) => (
        <Box sx={{ width: props.showDateRange ? "30%" : "15%" }} mr={1} pb={1.5}>
          <Box component="h1" className={style.filterHeader}>
            Store Lab
          </Box>
          <Select
            aria-label="Store Lab"
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            className={style.operationCommandThirdSearch}
            displayEmpty
          >
            <MenuItem value="" disabled>
              <p className="dropDownPlaceHolderTxt">Select Lab</p>
            </MenuItem>
            {props.storeLabAction.map((searchTerm, index) => {
              return (
                <MenuItem key={searchTerm.Id} value={searchTerm.Code}>
                  <p className="dropDownOptText">
                    {searchTerm.Description}
                  </p>
                </MenuItem>
              );
            })}
          </Select>
        </Box>
      )}
    />
    <Controller
      name="pendingStoreLabActionValue"
      control={methods.control}
      render={({ field, fieldState }) => (
        <Box sx={{ width: props.showDateRange ? "30%" : "15%" }} mr={1} pb={1.5}>
          <Box component="h1" className={style.filterHeader}>
            Pending Store Action
          </Box>

          <Select
            aria-label="Pending Store Action"
            value={field.value}
            onChange={field.onChange}
            className={style.operationCommandThirdSearch}
            displayEmpty
          >
            <MenuItem value="" disabled>
              <p className="dropDownPlaceHolderTxt">Select Action</p>
            </MenuItem>
            {props.pendingStoreLabAction.map((searchTerm, index) => {
              return (
                <MenuItem key={searchTerm.Id} value={searchTerm.Code}>
                  <p className="dropDownOptText">
                    {searchTerm.Description}
                  </p>
                </MenuItem>
              );
            })}
          </Select>
        </Box>
      )}
    />
  </>


  return (
    <div className={style.operationCommandSearchWrapper}>
      <Box component={'form'} onSubmit={methods.handleSubmit(handleSubmit)} sx={{ width: "100%" }}>
        <Box
          sx={{ width: "100%", display: "flex", alignItems: "center" }}
        >
          <Controller
            name="searchTerm"
            control={methods.control}
            render={({ field, fieldState }) => (
              <Box sx={{ width: "20%" }} mr={1} pb={1.5}>
                <Box component="h1" className={style.filterHeader}>
                  Search
                </Box>
                <Paper
                  component="form"
                  elevation={0}
                  className={style.operationCommandFirstSearch}
                >
                  <InputBase
                    className={style.operationCommandInput}
                    placeholder="Phone, Order Number"
                    onChange={(event) => {
                      if (event.target.value === "") {
                        props.handleSearchTermClear();
                      }
                      field.onChange(event)
                    }}
                    onKeyDown={(event) => {

                      if (event.key === 'Enter') {

                        if ((event.target as HTMLInputElement).value) handleFilterBySearchTerm();

                        event.preventDefault();
                      }
                    }}
                    value={field.value}
                  />
                  <IconButton
                    type="button"
                    className={style.operationCommandSearchBtn}
                    onClick={handleFilterBySearchTerm}
                  >
                    <Image src={searchIcon} alt="Search" width={14} height={15} />
                  </IconButton>
                </Paper>
              </Box>
            )}
          />

          <Box sx={{ width: props.showDateRange ? "50%" : "25%", display: 'flex', flexDirection: 'row' }}>
            <Controller
              name="dateFilterCode"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box sx={{ width: props.showDateRange ? "33%" : "100%" }} mr={1} pb={1.5}>
                  <Box component="h1" className={style.filterHeader}>
                    Date Range
                  </Box>
                  <Select
                    aria-label="Date Range"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    className={style.operationCommandThirdSearch}
                    displayEmpty
                  >
                    <MenuItem value="" disabled>
                      <p className="dropDownPlaceHolderTxt">Select Date Range</p>
                    </MenuItem>
                    {props.dateFilters.map((searchTerm, index) => {
                      return (
                        <MenuItem key={searchTerm.Id} value={searchTerm.Code}>
                          <p className="dropDownOptText">
                            {searchTerm.Description}
                          </p>
                        </MenuItem>
                      );
                    })}
                  </Select>
                </Box>
              )}
            />

            {props.showDateRange && <>
              <Controller
                name="viewFromDate"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <Box mr={1} className={style.dateBox}>
                    <Box
                      className={style.dateTitle}
                      role="heading"
                      aria-label="From"
                      tabIndex={0}
                    >
                      From Date
                    </Box>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DesktopDatePicker<Dayjs>
                        disableFuture
                        minDate={dayjs(filterMinDate)}
                        maxDate={dayjs()}
                        shouldDisableDate={shouldDisableFromDate}
                        format={DATE_FORMAT}
                        value={field.value ? dayjs(field.value) : null}
                        onChange={(value) => {
                          methods.setValue(
                            "viewFromDate",
                            dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
                          );
                          props.setViewFromDate(
                            dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
                          );
                          methods.trigger("viewFromDate");
                        }}
                        className={`${style.dateInput} ${!fieldState.error
                          ? style.withoutErrorBorder
                          : style.errorBorder
                          }`}
                        slotProps={{
                          textField: {
                            error: fieldState.error ? true : false,
                          },
                        }}
                      />
                    </LocalizationProvider>
                    <Box className={style.errorMessageBox}>
                      {fieldState.error ? <span> Enter a valid date </span> : null}
                    </Box>
                  </Box>
                )}
              />
              <Controller
                name="viewToDate"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <Box mr={1} className={style.dateBox}>
                    <Box
                      className={style.dateTitle}
                      role="heading"
                      aria-label="From"
                      tabIndex={0}
                    >
                      To Date
                    </Box>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DesktopDatePicker<Dayjs>
                        disableFuture
                        minDate={dayjs(filterMinDate)}
                        maxDate={dayjs()}
                        shouldDisableDate={shouldDisableToDate}
                        format={DATE_FORMAT}
                        value={field.value ? dayjs(field.value) : null}
                        onChange={(value) => {
                          methods.setValue(
                            "viewToDate",
                            dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
                          );
                          props.setViewToDate(
                            dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
                          );
                          methods.trigger("viewToDate");
                        }}
                        className={`${style.dateInput} ${!fieldState.error
                          ? style.withoutErrorBorder
                          : style.errorBorder
                          }`}
                      />
                    </LocalizationProvider>
                    <Box className={style.errorMessageBox}>
                      {fieldState.error ? <span>Enter a valid date</span> : null}
                    </Box>
                  </Box>
                )}
              />
            </>}
          </Box>

          {isShowFilter && (
            <>
              <Controller
                name="orderStatusActionValue"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <Box sx={{ width: "25%" }} mr={1} pb={1.5}>
                    <MultiSelect
                      displayCode={false}
                      label={
                        <Box component="h1" className={style.filterHeader}>
                          Order Status
                        </Box>
                      }
                      changeHandler={handleChangeMultiselectDropDown}
                      list={props.orderStatusAction}
                      keyName="orderStatusActionValue"
                      value={props.selectedOrderStatus}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage: fieldState.error?.message,
                      }} />
                  </Box>
                )}
              />
              {!props.showDateRange && <>
                {storeLabAndStoreFilterControll()}
              </>}
              <Box mr={1} mt={1}>
                <Button
                  type="submit"
                  className={style.operationCommandProcessBtn}
                >
                  Search
                </Button>
              </Box>
            </>
          )}
        </Box>
        {props.showDateRange && <Box
          sx={{ width: "50%", display: "flex", alignItems: "center" }}
        >
          {isShowFilter && storeLabAndStoreFilterControll()}
        </Box>}
      </Box>

    </div>
  );
}

export default OperationCommandCustomFilters;
