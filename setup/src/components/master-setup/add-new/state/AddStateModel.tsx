import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  GetALLCountriesDropdown,
  AddNewState,
  UpdateState,
} from "@/service/masterSetup.service";
import { SelectOption } from "@/types/masterSetup.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Dropdown from "../../../common/dropdown/Dropdown";
import style from "./AddStateModel.module.scss";
import { StateDTO, UpdateStateFormDTO } from "@/types/master-setup.types";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewStateModal = (props: {
  handleCloseModal: (reload: boolean) => void;
  formData: StateDTO;
  editMode: boolean;
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>(
    props.formData?.CountryName ? props.formData.CountryName : ""
  );
  const [countryList, setCountryList] = useState<SelectOption[]>([]);
  const [countryId, setCountyId] = useState<number>(0);
  const handleClose = () => props.handleCloseModal(false);
  const [isExcludedForRxRenewal, setIsExcludedForRxRenewal] = useState(true);
  const [IsDoctorConsultationEnabled, setIsDoctorConsultationEnabled] =
    useState(true);
  const [IsGuidedSalesEnabled, setIsGuidedSalesEnabled] = useState(true);

  const { showSnackBar } = useSnackBar();

  const {
    handleSubmit,
    control,
    formState: { errors },
    register,
    getValues,
    clearErrors,
  } = useForm({
    defaultValues: {
      name: props?.formData?.Name ? props.formData.Name : "",
      countryName: selectedCountry,
      code: props?.formData?.Code,
      stdcode: props?.formData?.STDCode,
      rxRenewalMinAge: props.formData?.RxRenewalMinAge,
      rxRenewalMaxAge: props.formData?.RxRenewalMaxAge,
    },
  });

  const onSubmit: any = (data: UpdateStateFormDTO) => {
    if (props.editMode) {
      const requestObj: UpdateStateFormDTO = {
        countryId: countryId,
        name: data.name,
        id: props?.formData?.Id,
        code: data?.code,
        stdcode: data?.stdcode,
        countryName: data.countryName,
        isExcludedForRxRenewal,
        IsDoctorConsultationEnabled,
        IsGuidedSalesEnabled,
      };
      if (!isExcludedForRxRenewal) {
        requestObj.rxRenewalMaxAge = data.rxRenewalMaxAge;
        requestObj.rxRenewalMinAge = data.rxRenewalMinAge;
      }

      updateState(requestObj);
    } else {
      const requestObj: UpdateStateFormDTO = {
        countryId: countryId,
        name: data?.name,
        id: props?.formData?.Id || 0,
        code: data?.code,
        stdcode: data?.stdcode,
        countryName: data.countryName,
        isExcludedForRxRenewal,
        IsDoctorConsultationEnabled,
        IsGuidedSalesEnabled,
      };

      if (!isExcludedForRxRenewal) {
        requestObj.rxRenewalMaxAge = data.rxRenewalMaxAge;
        requestObj.rxRenewalMinAge = data.rxRenewalMinAge;
      }

      createNewState(requestObj);
    }
  };

  const updateState = (data: UpdateStateFormDTO) => {
    UpdateState(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createNewState = (data: UpdateStateFormDTO) => {
    AddNewState(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getCountries = () => {
    GetALLCountriesDropdown()
      .then((resp) => {
        const countries: SelectOption[] = resp?.data?.Result;
        setCountryList(countries);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    if (selectedCountry) {
      for (const item of countryList) {
        if (item.Description === selectedCountry) {
          setCountyId(item.Id);
          item.Code;
        }
      }
    }
  }, [countryList, selectedCountry]);

  const addAgeValidation = () => {
    register("rxRenewalMinAge", {
      validate: (minAge: number | null) => {
        const maxAge = getValues("rxRenewalMaxAge");
        if (maxAge && minAge) {
          if (+maxAge < +minAge) {
            return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
              .MINIMUM_AGE_INVALID;
          }
          return true;
        } else {
          clearErrors("rxRenewalMaxAge");
          return true;
        }
      },
    });

    register("rxRenewalMaxAge", {
      validate: (maxAge: number | null) => {
        const minAge = getValues("rxRenewalMinAge");

        if (minAge && maxAge) {
          if (+minAge > +maxAge) {
            return SCHEDULAR_FORM_VALIDATION_MESSAGE.AGE_REGISTRATION_RULE
              .MINIMUM_AGE_INVALID;
          }
          return true;
        } else {
          clearErrors("rxRenewalMinAge");
          return true;
        }
      },
    });
  };

  useEffect(() => {
    setIsExcludedForRxRenewal(
      props.formData?.IsExcludedForRxRenewal ? true : false
    );
    setIsDoctorConsultationEnabled(
      props.formData?.IsDoctorConsultationEnabled ? true : false
    );
    setIsGuidedSalesEnabled(
      props.formData?.IsGuidedSalesEnabled ? true : false
    );
    addAgeValidation();
    getCountries();
  }, []);

  return (
    <Box className={style.countyModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props?.editMode ? "Edit State" : "Add State"}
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
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box className={style.formGroup}>
          <div>
            <Controller
              name="name"
              control={control}
              defaultValue={props.formData?.Name ? props.formData.Name : ""}
              rules={{
                required: "Please enter name",
                maxLength: {
                  value: 30,
                  message: "Please enter name less than 30",
                },
                validate: {
                  noEmptyString: (value) =>
                    value.trim() !== "" || "Please enter name",
                },
              }}
              render={({ field }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="addState">
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addState"
                    placeholder="Enter Name"
                    className={style.textInput}
                    error={errors?.name ? true : false}
                    {...field}
                  />
                  {errors.name && (
                    <FormHelperText error>
                      {errors?.name?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="countryName"
              control={control}
              rules={{ required: "Please select country" }}
              render={({ field }) => (
                <div>
                  <Dropdown
                    label="Country"
                    value={selectedCountry}
                    list={countryList}
                    showLabel={true}
                    selectedData={(data) => {
                      setCountyId(data.Id);
                    }}
                    handleChange={(event: any) => {
                      setSelectedCountry(event.target.value);
                      field.onChange(event);
                    }}
                    error={errors?.countryName ? true : false}
                    width="100%"
                  />
                  {errors.countryName && (
                    <FormHelperText error>
                      {errors.countryName.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="code"
              control={control}
              defaultValue={props.formData?.Code ? props.formData.Code : ""}
              rules={{
                required: "Please enter code",
                maxLength: {
                  value: 2,
                  message: "Please enter code less than 2",
                },
              }}
              render={({ field }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="addState">
                    Code *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addState"
                    placeholder="Enter Code"
                    className={style.textInput}
                    error={errors?.code ? true : false}
                    {...field}
                  />
                  {errors.code && (
                    <FormHelperText error>
                      {errors?.code?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="stdcode"
              defaultValue={
                props.formData?.STDCode ? props.formData.STDCode : ""
              }
              control={control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="Code">
                    STD Code
                  </InputLabel>
                  <CustomTextField
                    type="number"
                    margin="normal"
                    variant="outlined"
                    InputProps={{ inputProps: { min: 0 } }}
                    fullWidth
                    id="stdcode"
                    placeholder="Enter STD Code"
                    name="stdcode"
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

            <div className={style.isExcludedCheck}>
              <FormControlLabel
                checked={isExcludedForRxRenewal}
                control={<Checkbox />}
                label="Is Excluded"
                onChange={(event: any) => {
                  setIsExcludedForRxRenewal(event.target.checked);
                }}
                labelPlacement="start"
              />
            </div>

            {!isExcludedForRxRenewal && (
              <div className={style.formGroupGrid}>
                <Controller
                  name="rxRenewalMinAge"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.ageInputLabel}
                        htmlFor="minAge"
                      >
                        Min Age
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="RxRenewalMinAge"
                        name="RxRenewalMinAge"
                        type="number"
                        InputProps={{ inputProps: { min: 0 } }}
                        placeholder="Enter Code"
                        className={style.textInput}
                        error={!!fieldState?.error}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        value={field.value}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText error>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name="rxRenewalMaxAge"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.ageInputLabel}
                        htmlFor="addState"
                      >
                        Max Age
                      </InputLabel>
                      <CustomTextField
                        type="number"
                        margin="normal"
                        variant="outlined"
                        InputProps={{ inputProps: { min: 0 } }}
                        fullWidth
                        id="rxRenewalMaxAge"
                        name="rxRenewalMaxAge"
                        placeholder="Enter Code"
                        className={style.textInput}
                        error={!!fieldState?.error}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        value={field.value}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText error>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </div>
            )}

            <FormControlLabel
              checked={IsDoctorConsultationEnabled}
              control={<Checkbox />}
              label="Is Dr Consultation enabled"
              onChange={(event: any) => {
                setIsDoctorConsultationEnabled(event.target.checked);
              }}
              labelPlacement="start"
            />

            <div>
              <FormControlLabel
                checked={IsGuidedSalesEnabled}
                control={<Checkbox />}
                label="Is Guided Sales Enable"
                onChange={(event: any) => {
                  setIsGuidedSalesEnabled(event.target.checked);
                }}
                labelPlacement="start"
              />
            </div>
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
        >
          {props.editMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewStateModal;
