import style from "./AgeRestrictionRules.module.scss";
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
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { SelectOption } from "@/types/Store.types";
import {
  AddNewAgeRestrictionRule,
  GetAllSchedulerAppointmentTypeMenu,
  GetCompanyCategory,
  GetStates,
  GetStoreList,
  UpdateAgeRestrictionRule,
} from "@/service/scheduler.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { Controller, useForm } from "react-hook-form";
import {
  AgeRestrictionFormData,
  AgeRestrictionRuleEditData,
} from "@/types/scheduler.types";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const AddNewAgeRestrictionRules = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  editmode: boolean;
  editFormData: AgeRestrictionRuleEditData | null;
}) => {
  const { handleCloseModal, editmode, editFormData } = props;
  const handleClose = () => handleCloseModal(false);
  const { showSnackBar } = useSnackBar();
  const [selectAppointmentType, setSelectAppointmentType] = useState<
    SelectOption[]
  >([]);
  const [appointmentTypes, setAppointmentTypes] = useState<SelectOption[]>([]);
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);
  const [selectCompany, setSelectCompany] = useState<SelectOption[]>([]);
  const [lanes, setLanes] = useState<SelectOption[]>([]);
  const [companies, setCompanies] = useState<SelectOption[]>([]);
  const [selectState, setSelectState] = useState<SelectOption[]>([]);
  const [states, setstates] = useState<SelectOption[]>([]);
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [storevalueText, setStoreValueText] = useState("");

  const methods = useForm<AgeRestrictionFormData>({
    mode: "all",
    defaultValues: {
      storeExamRoomTypeId: editmode ? editFormData?.StoreExamRoomTypeId : null,
      maximumAge: editmode ? editFormData?.MaximumAge : null,
      minimumAge: editmode ? editFormData?.MinimumAge : null,
      storeIds: [],
      companyCategoryIds: [],
      stateIds: [],
      displayNote: editmode ? `${editFormData?.DisplayNote}` : "",
      appointmentTypeIds: [],
    },
    reValidateMode: "onChange",
  });

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: any
  ) => {
    switch (keyName) {
      case "companyCategoryIds":
        setSelectCompany(newValue);
        break;
      case "stateIds":
        setSelectState(newValue);
        break;
      case "storeIds":
        setSelectStore(newValue);
        break;
      case "appointmentTypeIds":
        setSelectAppointmentType(newValue);
        break;
    }
    methods.setValue(
      keyName,
      newValue.map((data) => data.Id)
    );
    methods.trigger(keyName);
  };

  const getAppointmentType = async (storeExamRoomTypeValue: number | null) => {
    await GetAllSchedulerAppointmentTypeMenu(storeExamRoomTypeValue)
      .then((res) => {
        setAppointmentTypes(res?.data?.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getAllFormData = () => {
    Promise.all([
      getAllMasterLookupByType("StoreExamRoomType"),
      GetCompanyCategory(),
      GetAllSchedulerAppointmentTypeMenu(),
      GetStates("usa"),
    ])
      .then((resp) => {
        setLanes(resp[0].data.Result);
        setCompanies(resp[1].data.Result);
        setAppointmentTypes(resp[2]?.data.Result);
        setstates(resp[3]?.data.Result);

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
            "stateIds",
            editFormData.States.map((data) => data.Id)
          );
          setSelectState(editFormData.States);
          methods.setValue(
            "appointmentTypeIds",
            editFormData.AppointmentTypes.map((data) => data.Id)
          );
          setSelectAppointmentType(editFormData.AppointmentTypes);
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

  /**
   * 1. remove validation from max age if min age exist
   * 2. if min age exist then validate max age is grater than min age
   * @param maxAge
   * @returns
   */
  const validateMaxAge = (maxAge: number | null) => {
    const minAge = methods.getValues("minimumAge");

    if (minAge && maxAge) {
      if (+minAge > +maxAge) {
        return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
          .MINIMUM_AGE_INVALID;
      }
      return true;
    } else if (!minAge && !maxAge) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
        .OPTIONAL_MAX_AGE_MESSAGE;
    } else {
      methods.clearErrors("minimumAge");
      return true;
    }
  };

  /**
   * 1. remove validation from min age if max age exist
   * 2. if max age exist then validate min age is less than min age
   * @param minAge
   * @returns
   */
  const validateMinAge = (minAge: number | null) => {
    const maxAge = methods.getValues("maximumAge");
    if (maxAge && minAge) {
      if (+maxAge < +minAge) {
        return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
          .MAXIMUM_AGE_INVALID;
      }
      return true;
    } else if (!maxAge && !minAge) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
        .OPTIONAL_MIN_AGE_MESSAGE;
    } else {
      methods.clearErrors("maximumAge");
      return true;
    }
  };

  /**
   *  remove validation from store if company or state exist
   * @param storeId
   * @returns
   */
  const validateStores = (storeId: number[]) => {
    const states = methods.getValues("stateIds");
    const companies = methods.getValues("companyCategoryIds");

    if (storeId.length > 0 && states.length > 0 && companies.length > 0) {
      return true;
    } else if (
      storeId.length === 0 &&
      states.length === 0 &&
      companies.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
        .OPTIONAL_STORE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  /**
   * remove validation from state if store or company exist
   * @param stateId
   * @returns
   */
  const validateState = (stateId: number[]) => {
    const stores = methods.getValues("storeIds");
    const companies = methods.getValues("companyCategoryIds");

    if (stores.length > 0 && stateId.length > 0 && companies.length > 0) {
      return true;
    } else if (
      stores.length === 0 &&
      stateId.length === 0 &&
      companies.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
        .OPTIONAL_STATE_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  /**
   *  remove validation from company if state or store exist
   * @param companyId
   * @returns
   */
  const validateCompany = (companyId: number[]) => {
    const states = methods.getValues("stateIds");
    const stores = methods.getValues("storeIds");

    if (stores.length > 0 && states.length > 0 && companyId.length > 0) {
      return true;
    } else if (
      stores.length === 0 &&
      states.length === 0 &&
      companyId.length === 0
    ) {
      return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
        .OPTIONAL_COMPANY_MESSAGE;
    } else {
      methods.clearErrors("companyCategoryIds");
      methods.clearErrors("stateIds");
      methods.clearErrors("storeIds");
      return true;
    }
  };

  const registerFormValidation = () => {
    //Lane Type
    methods.register("storeExamRoomTypeId", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE.LANE_TYPE,
      },
    });

    //Appointment type
    methods.register("appointmentTypeIds", {
      required: {
        value: true,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
            .APPOINTMENT_TYPE,
      },
    });

    methods.register("maximumAge", {
      validate: validateMaxAge,
    });

    methods.register("minimumAge", {
      validate: validateMinAge,
    });

    methods.register("companyCategoryIds", {
      validate: validateCompany,
    });

    methods.register("stateIds", {
      validate: validateState,
    });

    methods.register("storeIds", {
      validate: validateStores,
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

  // Fetch appointment type whenever the storeExamRoomType Id changes.
  const storeExamRoomTypeValue = methods.watch("storeExamRoomTypeId");
  useEffect(() => {
    if (storeExamRoomTypeValue) {
      getAppointmentType(storeExamRoomTypeValue);
    }
  }, [storeExamRoomTypeValue]);

  const addNewAgeRestrictionRules = (data: AgeRestrictionFormData) => {
    AddNewAgeRestrictionRule(data)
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
            ? err.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const updateDoubleBookingRules = (
    id: number,
    data: AgeRestrictionFormData
  ) => {
    UpdateAgeRestrictionRule(id, data)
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

  const handleSubmit = (data: AgeRestrictionFormData) => {
    if (editmode && editFormData) {
      updateDoubleBookingRules(editFormData.Id, data);
    } else {
      addNewAgeRestrictionRules(data);
    }
  };

  return (
    <Box className={style.ageRestrictionRuleModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editmode ? "Edit" : "Add"} Age Restriction Rule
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
            name="storeExamRoomTypeId"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="storeExamRoomTypeId"
                >
                  Lane Type*
                </InputLabel>
                <Select
                  fullWidth
                  className={style.selectInput}
                  value={field.value}
                  displayEmpty
                  renderValue={(value: any) => {
                    const option: any = lanes.find(({ Id }) => Id === value);
                    return option ? option.Description : "Select";
                  }}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  onBlur={(e) => {
                    field.onBlur();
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
            <Controller
              name="appointmentTypeIds"
              control={methods.control}
              render={({ field, fieldState }) => (
                <SchedulerMultiSelect
                  displayCode={false}
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="appointmentTypeIds"
                    >
                      Appointment Type*
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={appointmentTypes}
                  keyName="appointmentTypeIds"
                  value={selectAppointmentType}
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
              name="minimumAge"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="minimumage">
                    Minimum Age
                  </InputLabel>
                  <CustomTextField
                    type="number"
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="minimumage"
                    placeholder="Minimum Age"
                    InputProps={{ inputProps: { min: 0 } }}
                    name="minimumage"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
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
              name="maximumAge"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="maximumage">
                    Maximum Age
                  </InputLabel>
                  <CustomTextField
                    type="number"
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="maximumage"
                    placeholder="Maximum Age"
                    name="maximumdate"
                    InputProps={{ inputProps: { min: 0 } }}
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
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
          <Controller
            name="storeIds"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <SchedulerMultiSelect
                  displayCode={true}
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
            name="stateIds"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <SchedulerMultiSelect
                  displayCode={false}
                  label={
                    <InputLabel className={style.inputLabel} htmlFor="State">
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
              </div>
            )}
          />

          <Controller
            name="displayNote"
            control={methods.control}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="displaynotes">
                  Display Note
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="displaynotes"
                  placeholder="Enter Display Note"
                  name="displaynotes"
                  className={style.textInput}
                  value={field.value}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  onBlur={(e) => {
                    field.onBlur();
                  }}
                  multiline
                  rows={1}
                />
              </div>
            )}
          />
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

export default AddNewAgeRestrictionRules;
