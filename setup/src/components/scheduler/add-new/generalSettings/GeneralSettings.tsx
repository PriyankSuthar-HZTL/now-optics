import style from "./GeneralSettings.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  HOURS_IN_DAY,
  MINUTES_IN_HOUR,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { SelectOption } from "@/types/Store.types";
import {
  AddNewGeneralSettings,
  GetCompanyCategory,
  GetStoreList,
  UpdateGeneralSettings,
} from "@/service/scheduler.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { Controller, useForm } from "react-hook-form";
import {
  GeneralSettingsForm,
  GeneralSettingsPayLoad,
  GeneralSettingEditData,
} from "@/types/scheduler.types";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";
import { TIME_INTERVAL_MINUTES } from "@/mocks/general-settings.mock";
import CustomTimePicker from "@/components/scheduler/common/CustomTimePicker/CustomTimePicker";
import dayjs, { Dayjs } from "dayjs";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewGeneralSettingsModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  editmode: boolean;
  editFormData: GeneralSettingEditData | null;
}) => {
  const { handleCloseModal, editmode, editFormData } = props;
  const handleClose = () => handleCloseModal(false);
  const { showSnackBar } = useSnackBar();
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const [selectCompany, setSelectCompany] = useState<SelectOption[]>([]);
  const [lanes, setLanes] = useState<SelectOption[]>([]);
  const [companies, setCompanies] = useState<SelectOption[]>([]);
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [storevalueText, setStoreValueText] = useState("");
  const methods = useForm<GeneralSettingsForm>({
    mode: "all",
    defaultValues: {
      webBookingDefaultStoreExamRoomTypeId: editFormData
        ? editFormData.WebBookingDefaultStoreExamRoomTypeId
        : null,
      timeslotIntervalMinutes: "",
      openingThresholdTimeHour: "",
      openingThresholdTimeMinutes: "",
      closingThresholdTimeHour: "",
      closingThresholdTimeMinutes: "",
      lastDoubleBookingTimeHour: null,
      companyCategoryIds: [],
      storeIds: [],
    },
  });

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: any
  ) => {
    switch (keyName) {
      case "companyCategoryIds":
        setSelectCompany(newValue);
        break;
      case "storeIds":
        setSelectStore(newValue);
        break;
    }
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const getAllFormData = () => {
    Promise.all([
      getAllMasterLookupByType("StoreExamRoomType"),
      GetCompanyCategory(),
    ])
      .then((resp) => {
        setLanes(resp[0].data.Result);
        setCompanies(resp[1].data.Result);
        if (editmode && editFormData) {
          methods.setValue(
            "companyCategoryIds",
            editFormData.CompanyCategories.map((data) => data.Id)
          );
          setSelectCompany(editFormData.CompanyCategories);
          methods.setValue(
            "storeIds",
            editFormData.Stores.map((data) => data.Id)
          );
          setSelectStore(editFormData.Stores);
          methods.setValue(
            "timeslotIntervalMinutes",
            secondsToHms(editFormData.TimeslotInterval * 60).mDisplay
          );
          if (editFormData.OpeningThresholdTime) {
            const thresholdHour =
              editFormData.OpeningThresholdTime.split(":")[0];
            const thresholdMinutes =
              editFormData.OpeningThresholdTime.split(":")[1];
            methods.setValue("openingThresholdTimeHour", thresholdHour);
            methods.setValue("openingThresholdTimeMinutes", thresholdMinutes);
          }

          if (editFormData.ClosingThresholdTime) {
            const thresholdHour =
              editFormData.ClosingThresholdTime.split(":")[0];
            const thresholdMinutes =
              editFormData.ClosingThresholdTime.split(":")[1];
            methods.setValue("closingThresholdTimeHour", thresholdHour);
            methods.setValue("closingThresholdTimeMinutes", thresholdMinutes);
          }

          if (editFormData.LastDoubleBookingTime) {
            const lastDoubleBookingHour = dayjs(
              new Date().setHours(
                Number(editFormData.LastDoubleBookingTime?.split(":")[0]),
                Number(editFormData.LastDoubleBookingTime?.split(":")[1]),
                0,
                0
              )
            );
            methods.setValue(
              "lastDoubleBookingTimeHour",
              lastDoubleBookingHour
            );
          }
        }
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const validateOptionalStore = (storeIds: number[]) => {
    const companyCategoryIds = methods.getValues("companyCategoryIds");
    if (companyCategoryIds.length > 0 && storeIds.length > 0) {
      return true;
    } else if (companyCategoryIds.length === 0 && storeIds.length === 0) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.GENERAL_SETTINGS
        .OPTIONAL_STORE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      return true;
    }
  };

  const validateOptionalCategory = (companyCategoryIds: number[]) => {
    const storeIds = methods.getValues("storeIds");
    if (storeIds.length > 0 && companyCategoryIds.length > 0) {
      return true;
    } else if (companyCategoryIds.length === 0 && storeIds.length === 0) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.GENERAL_SETTINGS
        .OPTIONAL_COMPANY_MESSAGE;
    } else {
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const registerFormValidation = () => {
    methods.register("storeIds", {
      validate: validateOptionalStore,
    });
    methods.register("companyCategoryIds", {
      validate: validateOptionalCategory,
    });
    methods.register("webBookingDefaultStoreExamRoomTypeId", {
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.GENERAL_SETTINGS.LANE,
      },
    });
    methods.register("timeslotIntervalMinutes", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.GENERAL_SETTINGS
            .TIME_INTERVAL_MINUTES,
      },
    });
  };

  const updateStores = () => {
    GetStoreList(storevalueText)
      .then((resp) => {
        setStores(resp.data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (storevalueText && storevalueText.length >= 3) {
        updateStores();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [storevalueText]);

  useEffect(() => {
    getAllFormData();
    registerFormValidation();
  }, []);

  /**
   * convert hour and minutes to minutes
   * @param timeslotIntervalHour
   * @param timeslotIntervalMinutes
   * @returns
   */
  const calculateTimeInterval = (
    timeslotIntervalHour: string,
    timeslotIntervalMinutes: string
  ) => {
    let hour: number = timeslotIntervalHour
      ? parseInt(timeslotIntervalHour)
      : 0;
    let minutes: number = timeslotIntervalMinutes
      ? parseInt(timeslotIntervalMinutes)
      : 0;
    return hour * 60 + minutes;
  };
  /**
   * convert seconds to hour and minutes
   * @param secoend
   * @returns
   */
  const secondsToHms = (secoend: number) => {
    let h = Math.floor(+secoend / 3600);
    let m = Math.floor((+secoend % 3600) / 60);

    let hDisplay = h > 10 ? `${h}` : `0${h}`;
    let mDisplay = m > 10 ? `${m}` : `0${m}`;
    return { hDisplay, mDisplay };
  };

  const addGeneralSettings = (data: GeneralSettingsPayLoad) => {
    AddNewGeneralSettings(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const updateGeneralSettings = (data: GeneralSettingsPayLoad) => {
    UpdateGeneralSettings(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleSubmit = (data: GeneralSettingsForm) => {
    let payLoad: GeneralSettingsPayLoad = {
      webBookingDefaultStoreExamRoomTypeId:
        data.webBookingDefaultStoreExamRoomTypeId,
      timeslotInterval: data.timeslotIntervalMinutes,
      openingThresholdTime:
        data.openingThresholdTimeHour || data.openingThresholdTimeMinutes
          ? `${data.openingThresholdTimeHour || "00"}:${
              data.openingThresholdTimeMinutes || "00"
            }:00`
          : null,
      closingThresholdTime:
        data.closingThresholdTimeHour || data.closingThresholdTimeMinutes
          ? `${data.closingThresholdTimeHour || "00"}:${
              data.closingThresholdTimeMinutes || "00"
            }:00`
          : null,
      lastDoubleBookingTime: data?.lastDoubleBookingTimeHour?.format(
        "HH:mm"
      ) as string,
      companyCategoryIds: data.companyCategoryIds,
      storeIds: data.storeIds,
    };
    if (editmode && editFormData) {
      payLoad.id = editFormData.Id;
      updateGeneralSettings(payLoad);
    } else {
      addGeneralSettings(payLoad);
    }
  };

  return (
    <Box className={style.generalSettingsModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editmode ? "Edit" : "Add"} General Settings
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={methods.handleSubmit(handleSubmit)}>
        <Box className={style.formGroup}>
          <Controller
            name="storeIds"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <SchedulerMultiSelect
                  label={
                    <InputLabel className={style.inputLabel} htmlFor="Store">
                      Store
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={stores}
                  keyName="storeIds"
                  value={selectStore}
                  onChange={setStoreValueText}
                  err={{
                    error: fieldState.error ? true : false,
                    errorMessage: fieldState.error?.message,
                  }}
                  displayCode={true}
                />
              </div>
            )}
          />
          <Controller
            name="companyCategoryIds"
            control={methods.control}
            render={({ field, fieldState }) => (
              <SchedulerMultiSelect
                displayCode={false}
                label={
                  <InputLabel className={style.inputLabel} htmlFor="Company">
                    Company
                  </InputLabel>
                }
                changeHandler={handleChangeMultiselectDropDown}
                list={companies}
                keyName="companyCategoryIds"
                value={selectCompany}
                err={{
                  error: fieldState.error ? true : false,
                  errorMessage: fieldState.error?.message,
                }}
              />
            )}
          />
          <Controller
            name="webBookingDefaultStoreExamRoomTypeId"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel}>
                  Default Store Lane*
                </InputLabel>
                <Select
                  fullWidth
                  className={style.selectInput}
                  value={field.value}
                  displayEmpty={true}
                  renderValue={(value: any) => {
                    const option: any = lanes.find(({ Id }) => Id === value);
                    return option
                      ? option.Description
                      : "Select Default Store Lane";
                  }}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!fieldState?.error}
                >
                  {lanes.map((option: any) => (
                    <MenuItem key={option.Id} value={option.Id}>
                      {option.Description}
                    </MenuItem>
                  ))}
                </Select>
                {!!fieldState?.error && (
                  <FormHelperText className={style.error}>
                    {fieldState?.error?.message}
                  </FormHelperText>
                )}
              </div>
            )}
          />
          <div>
            <InputLabel className={style.inputLabel}>Time Interval</InputLabel>
            <div className={style.timeIntervalGrid}>
              <Controller
                name="timeslotIntervalMinutes"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="startTimeHour"
                    >
                      Minutes*
                    </InputLabel>
                    <Select
                      id="startTimeHour"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = TIME_INTERVAL_MINUTES.find(
                          ({ Code }) => Code === value
                        );

                        return option ? option.Description : "Mins";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {TIME_INTERVAL_MINUTES.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Code}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
          <div>
            <InputLabel className={style.inputLabel}>
              Opening Threshold Time
            </InputLabel>
            <div className={style.formGrid}>
              <Controller
                name="openingThresholdTimeHour"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="startTimeHour"
                    >
                      Hours
                    </InputLabel>
                    <Select
                      id="startTimeHour"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = HOURS_IN_DAY.find(
                          ({ Code }) => Code === value
                        );

                        return option ? option.Description : "Hours";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {HOURS_IN_DAY.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Code}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="openingThresholdTimeMinutes"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="startTimeHour"
                    >
                      Minutes
                    </InputLabel>
                    <Select
                      id="startTimeHour"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = MINUTES_IN_HOUR.find(
                          ({ Code }) => Code === value
                        );

                        return option ? option.Description : "Mins";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {MINUTES_IN_HOUR.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Code}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
          <div>
            <InputLabel className={style.inputLabel}>
              Closing Threshold Time
            </InputLabel>
            <div className={style.formGrid}>
              <Controller
                name="closingThresholdTimeHour"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="startTimeHour"
                    >
                      Hours
                    </InputLabel>
                    <Select
                      id="startTimeHour"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = HOURS_IN_DAY.find(
                          ({ Code }) => Code === value
                        );

                        return option ? option.Description : "Hours";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {HOURS_IN_DAY.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Code}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="closingThresholdTimeMinutes"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="startTimeHour"
                    >
                      Minutes
                    </InputLabel>
                    <Select
                      id="startTimeHour"
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      renderValue={(value: any) => {
                        const option: any = MINUTES_IN_HOUR.find(
                          ({ Code }) => Code === value
                        );

                        return option ? option.Description : "Mins";
                      }}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    >
                      {MINUTES_IN_HOUR.map((option: any) => (
                        <MenuItem key={option.Id} value={option.Code}>
                          {option.Description}
                        </MenuItem>
                      ))}
                    </Select>
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
          <div>
            <Controller
              control={methods.control}
              name="lastDoubleBookingTimeHour"
              render={({ field, fieldState }) => (
                <>
                  <CustomTimePicker
                    label={`Last Double Booking time`}
                    labelStyle={style.labelStyle}
                    value={field.value}
                    onChange={(newValue: Dayjs, context: any) => {
                      methods.setValue("lastDoubleBookingTimeHour", newValue);
                    }}
                    onBlur={field.onBlur}
                    slotProps={{
                      textField: {
                        inputProps: {
                          "data-testid": "add-new-store-end-date-time",
                        },
                        error: !!fieldState?.error,
                      },
                    }}
                  />
                  {!!fieldState?.error && (
                    <FormHelperText className={style.error}>
                      {fieldState?.error?.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {editmode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewGeneralSettingsModal;
