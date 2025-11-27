import style from "./AddCourierServiceProvider.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import { AddCourierServiceProviderProps } from "@/types/Permission.types";
import { FormDataCourierServiceProviderSetupDTO } from "@/types/order.types";
import {
  CourierServiceProviderErrorConstants,
  DefaultCourierServiceProviderSetupFormData,
} from "@/constants/order.constants";
import {
  AddNewCourierServiceProvider,
  EditCourierServiceProvider,
  GetCompanyCategoriesDropdown,
  getCourierServiceProviderById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddCourierServiceProvider = (props: AddCourierServiceProviderProps) => {
  const [companyCategorySelectOptions, setCompanyCategorySelectOptions] =
    useState<SelectOption[]>([]);
  const [selectedCompanyCategory, setSelectedCompanyCategory] = useState<
    SelectOption[]
  >([]);
  const { showSnackBar } = useSnackBar();

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([GetCompanyCategoriesDropdown()]);
    setCompanyCategorySelectOptions(result[0].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    control,
    clearErrors,
  } = useForm<FormDataCourierServiceProviderSetupDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getCourierServiceProviderById(
              props.selectedCourierServiceProviderData?.Id
            ),
            GetCompanyCategoriesDropdown(),
          ]);
          const SelectedCompanyAvailabilityData = result[1].data.Result.filter(
            (obj: any) =>
              result[0].data.Result.CourierServiceProviderCompanyCategoryMappings.includes(
                obj.Id
              )
          );
          setSelectedCompanyCategory(SelectedCompanyAvailabilityData);
          return {
            ...result[0].data.Result,
            CourierServiceProviderCompanyCategoryMappings:
              SelectedCompanyAvailabilityData,
          };
        }
      : DefaultCourierServiceProviderSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataCourierServiceProviderSetupDTO) => {
    const postData = {
      ...data,
      CourierServiceProviderCompanyCategoryMappings:
        selectedCompanyCategory.map((obj) => obj.Id),
    };
    if (!props.isEditMode) {
      AddNewCourierServiceProvider(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getCourierServiceProviderTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      EditCourierServiceProvider(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getCourierServiceProviderTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const validateMinLength = (value: any) => {
    const maxLength = getValues("TrackingNumberMaxLength");
    if (Number(value) > 255) {
      return "Tracking number min length cannot be greater then 255.";
    } else if (Number(value) > Number(maxLength)) {
      return "Tracking number min length must be less than tracking number max length.";
    }
    return true;
  };

  const validateMaxLength = (value: any) => {
    const minLength = getValues("TrackingNumberMinLength");
    if (Number(value) > 255) {
      return "Tracking number max length cannot be greater then 255.";
    } else if (Number(value) < Number(minLength)) {
      return "Tracking number max length must be greater than tracking number min length.";
    } else {
      clearErrors("TrackingNumberMinLength");
    }
    return true;
  };

  const validateMaskLength = (value: any) => {
    const maxLength = getValues("TrackingNumberMaxLength");
    if (value.length > Number(maxLength)) {
      return "Tracking number mask must be less than tracking number max length.";
    } else if (value.length > 500) {
      return "Tracking number mask cannot be greater then 500.";
    }
    return true;
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Courier Service Provider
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
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Code">
                  Code*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Code", { required: true, maxLength: 10 })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  error={!!errors.Code}
                  fullWidth
                  disabled={props.isEditMode}
                />
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {CourierServiceProviderErrorConstants.ERROR.CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {CourierServiceProviderErrorConstants.ERROR.CODE}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Description">
                  Description*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Description", {
                    required: true,
                    maxLength: 30,
                  })}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                  disabled={props.isEditMode}
                />
                {errors.Description &&
                  errors.Description.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        CourierServiceProviderErrorConstants.ERROR
                          .DESCRIPTION_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
                {errors.Description &&
                  errors.Description.type === "required" && (
                    <FormHelperText className={style.error}>
                      {CourierServiceProviderErrorConstants.ERROR.DESCRIPTION}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="TrackingNumberMinLength"
                >
                  Tracking Number Min Length
                </InputLabel>
                <Controller
                  name="TrackingNumberMinLength"
                  control={control}
                  defaultValue=""
                  rules={{
                    validate: validateMinLength,
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      type="number"
                      onKeyDown={blockInvalidChar}
                      {...field}
                      className={style.textInput}
                      placeholder="Enter the tracking number min length"
                      fullWidth
                      error={!!errors.TrackingNumberMinLength}
                      helperText={errors.TrackingNumberMinLength?.message}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="TrackingNumberMaxLength"
                >
                  Tracking Number Max Length
                </InputLabel>
                <Controller
                  name="TrackingNumberMaxLength"
                  control={control}
                  defaultValue=""
                  rules={{
                    validate: validateMaxLength,
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      type="number"
                      onKeyDown={blockInvalidChar}
                      {...field}
                      className={style.textInput}
                      placeholder="Enter the tracking number max length"
                      fullWidth
                      error={!!errors.TrackingNumberMaxLength}
                      helperText={errors.TrackingNumberMaxLength?.message}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="TrackingNumberMask"
                >
                  Tracking Number Mask
                </InputLabel>
                <Controller
                  name="TrackingNumberMask"
                  control={control}
                  defaultValue=""
                  rules={{
                    validate: validateMaskLength,
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      {...field}
                      className={style.textInput}
                      placeholder="Enter the tracking number max length"
                      fullWidth
                      error={!!errors.TrackingNumberMask}
                      helperText={errors.TrackingNumberMask?.message}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Remark">
                  Remark
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Remark")}
                  placeholder="Enter the remark"
                  className={style.textInput}
                  fullWidth
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12} className={style.multiselectContainer}>
              <Box>
                <Controller
                  {...register("CourierServiceProviderCompanyCategoryMappings")}
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="CourierServiceProviderCompanyCategoryMappings"
                        >
                          Company Availability*
                        </InputLabel>
                      }
                      placeHolderText={"Select company availability"}
                      changeHandler={(newValue: any) => {
                        setSelectedCompanyCategory(newValue);
                        clearErrors(
                          "CourierServiceProviderCompanyCategoryMappings"
                        );
                        setValue(
                          "CourierServiceProviderCompanyCategoryMappings",
                          newValue
                        );
                      }}
                      list={companyCategorySelectOptions}
                      keyName="CourierServiceProviderCompanyCategoryMappings"
                      value={selectedCompanyCategory}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage:
                          CourierServiceProviderErrorConstants.ERROR
                            .COMPANY_AVAILABILITY,
                      }}
                    />
                  )}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddCourierServiceProvider;
