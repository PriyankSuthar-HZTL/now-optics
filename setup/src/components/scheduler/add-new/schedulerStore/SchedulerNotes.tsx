import style from "./SchedulerStore.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  SchedulerNotesForm,
  SchedulerNotesUpdateData,
} from "@/types/scheduler.types";
import {
  AddNewSchedulerNote,
  GetAllSchedulerNotesList,
  GetBrand,
  GetCompanyCategory,
  GetDistrict,
  GetStates,
  GetStoreList,
  UpdateNewSchedulerNotes,
} from "@/service/scheduler.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { Controller, useForm } from "react-hook-form";
import { SelectOption } from "@/types/Store.types";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import Image from "next/image";
import calendarIcon from "@root/assets/Images/icons/calendar.svg";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const AddSchedulerNotes = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  schedulerStatusDetails: SchedulerNotesUpdateData;
  editmode: boolean;
}) => {
  const { schedulerStatusDetails, handleCloseModal, setModalOpen, editmode } =
    props;
  const [selectCompany, setSelectCompany] = useState<SelectOption[]>([]);
  const [selectBrand, setSelectBrand] = useState<SelectOption[]>([]);
  const [selectState, setSelectState] = useState<SelectOption[]>([]);
  const [selectDistrict, setSelectDistrict] = useState<SelectOption[]>([]);
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const handleClose = () => handleCloseModal(false);
  const { showSnackBar } = useSnackBar();
  const [categories, setCategories] = useState<SelectOption[]>([]);
  const [companies, setCompanies] = useState<SelectOption[]>([]);
  const [brands, setBrands] = useState<SelectOption[]>([]);
  const [states, setstates] = useState<SelectOption[]>([]);
  const [districts, setDistricts] = useState<SelectOption[]>([]);
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [storevalueText, setStoreValueText] = useState("");

  const methods = useForm<SchedulerNotesForm>({
    mode: "onSubmit",
    defaultValues: {
      schedulerStoreNoteCategoryId: editmode
        ? schedulerStatusDetails.SchedulerStoreNoteCategory.Id
        : null,
      note: editmode ? schedulerStatusDetails.Note : "",
      startDate:
        editmode && schedulerStatusDetails?.StartDate
          ? dayjs(schedulerStatusDetails.StartDate).format(DATE_FORMAT)
          : null,
      endDate:
        editmode && schedulerStatusDetails?.EndDate
          ? dayjs(schedulerStatusDetails.EndDate).format(DATE_FORMAT)
          : null,
      companyCategoryIds: [],
      storeBrandIds: [],
      stateIds: [],
      districtIds: [],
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
      case "storeBrandIds":
        setSelectBrand(newValue);
        break;
      case "stateIds":
        setSelectState(newValue);
        break;
      case "districtIds":
        setSelectDistrict(newValue);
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
      GetAllSchedulerNotesList(),
      GetDistrict(),
      GetBrand(),
      GetCompanyCategory(),
      GetStates("usa"),
    ])
      .then((resp) => {
        setCategories(resp[0].data.Result);
        setDistricts(resp[1].data.Result);
        setBrands(resp[2].data.Result);
        setCompanies(resp[3].data.Result);
        setstates(resp[4].data.Result);

        if (editmode && schedulerStatusDetails) {
          methods.setValue(
            "companyCategoryIds",
            schedulerStatusDetails.CompanyCategories.map((data) => data.Id)
          );

          setSelectCompany(schedulerStatusDetails.CompanyCategories);

          methods.setValue(
            "storeBrandIds",
            schedulerStatusDetails.Brands.map((data) => data.Id)
          );
          setSelectBrand(schedulerStatusDetails.Brands);

          methods.setValue(
            "stateIds",
            schedulerStatusDetails.States.map((data) => data.Id)
          );
          setSelectState(schedulerStatusDetails.States);

          methods.setValue(
            "districtIds",
            schedulerStatusDetails.Districts.map((data) => data.Id)
          );
          setSelectDistrict(schedulerStatusDetails.Districts);

          methods.setValue(
            "storeIds",
            schedulerStatusDetails.Stores.map((data) => data.Id)
          );
          setSelectStore(schedulerStatusDetails.Stores);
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
    const stateIds = methods.getValues("stateIds");
    const districtIds = methods.getValues("districtIds");
    const brandIds = methods.getValues("storeBrandIds");
    if (
      companyCategoryIds.length > 0 &&
      storeIds.length > 0 &&
      stateIds.length > 0 &&
      districtIds.length > 0 &&
      brandIds.length > 0
    ) {
      return true;
    } else if (
      companyCategoryIds.length === 0 &&
      storeIds.length === 0 &&
      stateIds.length === 0 &&
      districtIds.length === 0 &&
      brandIds.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES
        .OPTIONAL_STORE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("districtIds");
      methods.clearErrors("storeBrandIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const validateOptionalState = (stateIds: number[]) => {
    const companyCategoryIds = methods.getValues("companyCategoryIds");
    const storeIds = methods.getValues("storeIds");
    const districtIds = methods.getValues("districtIds");
    const brandIds = methods.getValues("storeBrandIds");
    if (
      companyCategoryIds.length > 0 &&
      storeIds.length > 0 &&
      brandIds.length > 0 &&
      stateIds.length > 0 &&
      districtIds.length > 0
    ) {
      return true;
    } else if (
      companyCategoryIds.length === 0 &&
      storeIds.length === 0 &&
      brandIds.length === 0 &&
      stateIds.length === 0 &&
      districtIds.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES
        .OPTIONAL_STATE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("districtIds");
      methods.clearErrors("storeBrandIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const validateOptionalCompany = (companyCategory: number[]) => {
    const stateIds = methods.getValues("stateIds");
    const storeIds = methods.getValues("storeIds");
    const districtIds = methods.getValues("districtIds");
    const brandIds = methods.getValues("storeBrandIds");
    if (
      companyCategory.length > 0 &&
      storeIds.length > 0 &&
      brandIds.length > 0 &&
      stateIds.length > 0 &&
      districtIds.length > 0
    ) {
      return true;
    } else if (
      companyCategory.length === 0 &&
      storeIds.length === 0 &&
      brandIds.length === 0 &&
      stateIds.length === 0 &&
      districtIds.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES
        .OPTIONAL_COMPANY_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("districtIds");
      methods.clearErrors("storeBrandIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const validateOptionalBrand = (storeBrandIds: number[]) => {
    const stateIds = methods.getValues("stateIds");
    const storeIds = methods.getValues("storeIds");
    const districtIds = methods.getValues("districtIds");
    const companyCategoryIds = methods.getValues("companyCategoryIds");

    if (
      companyCategoryIds.length > 0 &&
      storeIds.length > 0 &&
      storeBrandIds.length > 0 &&
      stateIds.length > 0 &&
      districtIds.length > 0
    ) {
      return true;
    } else if (
      companyCategoryIds.length === 0 &&
      storeIds.length === 0 &&
      storeBrandIds.length === 0 &&
      stateIds.length === 0 &&
      districtIds.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES
        .OPTIONAL_BRAND_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("districtIds");
      methods.clearErrors("storeBrandIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const validateOptionalDistrict = (districtIds: number[]) => {
    const stateIds = methods.getValues("stateIds");
    const storeIds = methods.getValues("storeIds");
    const brandIds = methods.getValues("storeBrandIds");
    const companyCategoryIds = methods.getValues("companyCategoryIds");
    if (
      companyCategoryIds.length > 0 &&
      storeIds.length > 0 &&
      brandIds.length > 0 &&
      stateIds.length > 0 &&
      districtIds.length > 0
    ) {
      return true;
    } else if (
      companyCategoryIds.length === 0 &&
      storeIds.length === 0 &&
      brandIds.length === 0 &&
      stateIds.length === 0 &&
      districtIds.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES
        .OPTIONAL_DISTRICT_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("districtIds");
      methods.clearErrors("storeBrandIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const validateOptionalStartDate = (value: string | null) => {
    const startDate = methods.getValues("startDate");
    const hasStartDateError = methods.getFieldState("startDate").error;
    if (startDate && hasStartDateError) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.START_DATE;
    } else {
      methods.clearErrors("startDate");
      return true;
    }
  };

  const validateOptionalEndDate = (value: string | null) => {
    const endDate = methods.getValues("endDate");
    const hasEndDateError = methods.getFieldState("endDate").error;
    if (endDate && hasEndDateError) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.WORKING_HOUR_RULE.END_DATE;
    } else {
      methods.clearErrors("endDate");
      return true;
    }
  };

  const registerFormValidation = () => {
    //schedulerStoreNoteCategoryId
    methods.register("schedulerStoreNoteCategoryId", {
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES.CATEGORY,
      },
    });
    //note
    methods.register("note", {
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.SCHEDULER_NOTES.NOTES,
      },
    });
    //State
    methods.register("stateIds", {
      validate: validateOptionalState,
    });
    //Store
    methods.register("storeIds", {
      validate: validateOptionalStore,
    });
    //District
    methods.register("districtIds", {
      validate: validateOptionalDistrict,
    });
    //Brand
    methods.register("storeBrandIds", {
      validate: validateOptionalBrand,
    });
    //Company
    methods.register("companyCategoryIds", {
      validate: validateOptionalCompany,
    });
    methods.register("startDate", {
      validate: validateOptionalStartDate,
    });

    methods.register("endDate", {
      validate: validateOptionalEndDate,
    });
  };

  useEffect(() => {
    getAllFormData();
    registerFormValidation();
  }, []);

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

  const updateSchedulerNotes = (id: string, data: SchedulerNotesForm) => {
    UpdateNewSchedulerNotes(id, data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const addSchedulerNotes = (data: SchedulerNotesForm) => {
    AddNewSchedulerNote(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleSubmit = (data: SchedulerNotesForm) => {
    if (editmode && schedulerStatusDetails) {
      updateSchedulerNotes(schedulerStatusDetails.Id, data);
    } else {
      addSchedulerNotes(data);
    }
  };

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editmode ? "Edit" : "Add"} Scheduler Notes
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
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box className={style.formGroup}>
            <div>
              <Controller
                name="schedulerStoreNoteCategoryId"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <Typography className={style.inputLabel}>
                      Category*
                    </Typography>
                    <Select
                      fullWidth
                      className={style.selectInput}
                      displayEmpty
                      value={field.value}
                      renderValue={(value: any) => {
                        const option: any = categories.find(
                          ({ Id }) => Id === value
                        );
                        return option ? option.Description : "Select Category";
                      }}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      error={!!fieldState?.error}
                    >
                      {categories.map((option) => (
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
              <Controller
                name="note"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel} htmlFor="note">
                      Note*
                    </InputLabel>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="note"
                      placeholder="Enter note"
                      name="note"
                      className={style.textInput}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                      multiline={true}
                      rows={4}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <div className={style.formGrid}>
                <Controller
                  name="startDate"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="startDate"
                      >
                        Start Date
                      </InputLabel>
                      <DesktopDatePicker<Dayjs>
                        sx={{ width: "100%", borderRadius: "10px" }}
                        className={style.textInput}
                        disablePast={editmode ? false : true}
                        value={field.value ? dayjs(field.value) : null}
                        onChange={(value, context) => {
                          if (value && value?.isValid()) {
                            methods.setValue(
                              "startDate",
                              dayjs(value).format(DATE_FORMAT)
                            );
                          } else {
                            methods.setValue("startDate", null);
                          }
                          if (context.validationError) {
                            methods.setError(
                              "startDate",
                              {
                                type: "custom",
                                message:
                                  SCHEDULAR_FORM_VALIDATION_MESSAGE
                                    .WORKING_HOUR_RULE.START_DATE,
                              },
                              { shouldFocus: true }
                            );
                            field.onChange(validateOptionalStartDate);
                          } else {
                            methods.clearErrors("startDate");
                          }
                        }}
                        format={DATE_FORMAT}
                        slotProps={{
                          openPickerIcon: () => {
                            return (
                              <Image
                                src={calendarIcon}
                                alt="date"
                                height={24}
                                width={24}
                                className={style.iconStyle}
                                color="black"
                              />
                            );
                          },
                          textField: {
                            inputProps: {
                              "data-testid": "add-new-store-opening-date-time",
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
                    </div>
                  )}
                />
                <Controller
                  name="endDate"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="endDate"
                      >
                        End Date
                      </InputLabel>
                      <DesktopDatePicker<Dayjs>
                        sx={{ width: "100%" }}
                        className={style.textInput}
                        value={field.value ? dayjs(field.value) : null}
                        onChange={(value, context) => {
                          if (value && value?.isValid()) {
                            methods.setValue(
                              "endDate",
                              dayjs(value).format(DATE_FORMAT)
                            );
                          } else {
                            methods.setValue("endDate", null);
                          }

                          if (context.validationError) {
                            methods.setError("endDate", {
                              type: "deps",
                              message:
                                SCHEDULAR_FORM_VALIDATION_MESSAGE
                                  .WORKING_HOUR_RULE.END_DATE,
                            });
                            field.onChange(validateOptionalEndDate);
                          } else {
                            methods.clearErrors("endDate");
                          }
                        }}
                        format={DATE_FORMAT}
                        disablePast={true}
                        minDate={
                          methods.getValues("startDate")
                            ? dayjs(methods.getValues("startDate")).isAfter(
                                dayjs()
                              )
                              ? dayjs(methods.getValues("startDate"))
                              : dayjs()
                            : dayjs()
                        }
                        slotProps={{
                          openPickerIcon: () => {
                            return (
                              <div className={style.dateTimeIconWrapper}>
                                <Image
                                  src={calendarIcon}
                                  alt="date"
                                  height={24}
                                  width={24}
                                  className={style.iconStyle}
                                  color="black"
                                />
                              </div>
                            );
                          },
                          textField: {
                            inputProps: {
                              "data-testid": "add-new-store-closing-date-time",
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
                    </div>
                  )}
                />
              </div>
              <div className={style.formGrid}>
                <Controller
                  name="companyCategoryIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={false}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="Company"
                        >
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
                  name="storeBrandIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={false}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="Brand"
                        >
                          Brand
                        </InputLabel>
                      }
                      changeHandler={handleChangeMultiselectDropDown}
                      list={brands}
                      keyName="storeBrandIds"
                      value={selectBrand}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage: fieldState.error?.message,
                      }}
                    />
                  )}
                />
              </div>
              <div className={style.formGrid}>
                <Controller
                  name="stateIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={false}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="State"
                        >
                          State
                        </InputLabel>
                      }
                      changeHandler={handleChangeMultiselectDropDown}
                      list={states}
                      keyName="stateIds"
                      value={selectState}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage: fieldState.error?.message,
                      }}
                    />
                  )}
                />
                <Controller
                  name="districtIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={false}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="District"
                        >
                          District
                        </InputLabel>
                      }
                      changeHandler={handleChangeMultiselectDropDown}
                      list={districts}
                      keyName="districtIds"
                      value={selectDistrict}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage: fieldState.error?.message,
                      }}
                    />
                  )}
                />
              </div>
              <div className={style.formGrid}>
                <Controller
                  name="storeIds"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <SchedulerMultiSelect
                      displayCode={true}
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="Store"
                        >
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
                    />
                  )}
                />
              </div>
            </div>
          </Box>
        </LocalizationProvider>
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

export default AddSchedulerNotes;
