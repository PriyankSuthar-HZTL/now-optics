import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  AddNewTaxEntity,
  UpdateTaxEntity,
} from "@/service/masterSetup.service";

import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import {
  SNACKBAR_COLOR_TYPE,
  isZipcodeValidRegex,
  isNumeric,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./AddTaxEntityModel.module.scss";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { ZipCodeMask } from "@/components/common/ZipCodeMask/ZipCodeMask";
import { normalizeWhitespace } from "@root/host/src/utils/common.utils";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewTaxEntityModal = (props: {
  handleCloseModal: (reload: boolean) => void;
  formData: any;
  editMode: boolean;
}) => {
  const handleClose = () => props.handleCloseModal(false);
  const { showSnackBar } = useSnackBar();
  const [maskedZipCode, setMaskedZipCode] = useState<string>("");
  const {
    handleSubmit,
    control,
    formState: { errors },
    resetField,
    reset,
    getValues,
  } = useForm({
    defaultValues: {
      id: props.formData?.taxEntity?.id ? props.formData?.taxEntity?.id : "",
      name: props.formData?.taxEntity?.name
        ? props.formData?.taxEntity?.name
        : "",
      code: props.formData?.taxEntity?.code
        ? props.formData.taxEntity?.code
        : "",
      ein: props.formData?.taxEntity?.ein ? props.formData?.taxEntity.ein : "",
      npiNumber: props.formData?.taxEntity?.npiNumber
        ? props.formData?.taxEntity?.npiNumber
        : "",
      addressLine1: props?.formData?.address?.addressLine1
        ? props.formData?.address?.addressLine1
        : "",
      addressLine2: props.formData?.address?.addressLine2
        ? props.formData?.address?.addressLine2
        : "",
      addressLine3: props.formData?.address?.addressLine3
        ? props.formData?.address?.addressLine3
        : "",
      zipCode: props?.formData?.address?.zipCode
        ? props.formData?.address?.zipCode
        : "",
    },
    mode: "onChange",
  });

  const onSubmit = (data: any) => {
    if (props.editMode) {
      const requestObj = {
        taxEntity: {
          id: data?.id,
          code: data.code?.trim(),
          name: data.name?.trim(),
          ein: data.ein?.trim(),
          npiNumber: data.npiNumber?.trim() || "",
        },
        address: {
          addressLine1: normalizeWhitespace(data?.addressLine1),
          addressLine2: normalizeWhitespace(data?.addressLine2),
          addressLine3: normalizeWhitespace(data?.addressLine3),
          zipCode: data?.zipCode,
        },
      };
      updateTaxEntityDetails(requestObj);
    } else {
      const requestObj = {
        taxEntity: {
          code: data.code?.trim(),
          name: data.name?.trim(),
          ein: data.ein?.trim(),
          npiNumber: data.npiNumber?.trim() || "",
        },
        address: {
          addressLine1: normalizeWhitespace(data.addressLine1),
          addressLine2: normalizeWhitespace(data.addressLine2) || "",
          addressLine3: normalizeWhitespace(data.addressLine3) || "",
          zipCode: data.zipCode.trim() || "",
        },
      };
      createNewTaxEntity(requestObj);
    }
  };

  const updateTaxEntityDetails = (data: any) => {
    UpdateTaxEntity(data)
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

  const createNewTaxEntity = (data: any) => {
    AddNewTaxEntity(data)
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

  const validateName = (name: string) => {
    if (!name.trim()) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_COUNTY_NAME;
    } else if (name.trim().length > 200) {
      return MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_MAX_LENGTH;
    }
    return true;
  };

  const validateCode = (name: string) => {
    if (!name.trim()) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_COUNTY_NAME;
    } else if (name.trim().length > 4) {
      return MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_CODE_MAX_LENGTH;
    }
    return true;
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  useEffect(() => {
    if (props.formData?.taxEntity?.code) {
      resetField("code", props.formData.taxEntity.code);
    }
  }, [props.formData?.taxEntity?.code]);

  useEffect(() => {
    if (props.formData?.address?.zipCode) {
      setMaskedZipCode(props.formData?.address?.zipCode);
    }
  }, [props.formData?.address?.zipCode]);

  return (
    <Box className={style.countyModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props?.editMode ? "Edit " : "Add "}Tax Entity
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
          <Controller
            name="name"
            control={control}
            defaultValue={
              props.formData?.taxEntity.name
                ? props.formData.taxEntity.name
                : ""
            }
            rules={{
              required: MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_NAME_REQUIRED,
              validate: validateName,
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Name *
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter name"
                  error={!!fieldState?.error}
                  className={style.textInput}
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
            name="code"
            control={control}
            defaultValue={props.formData?.taxEntity?.code}
            rules={{
              required: MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_CODE_REQUIRED,
              validate: validateCode,
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Code *
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter code"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  disabled={props.editMode}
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
            name="ein"
            control={control}
            defaultValue={
              props.formData?.taxEntity.ein ? props.formData?.taxEntity.ein : ""
            }
            rules={{
              required: MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_EIN_REQUIRED,
              validate: {
                isNumericAndLength: (value) => {
                  if (value) {
                    const isNumericStatus = isNumeric.test(value);
                    const isValidLength = value.length === 9;
                    return (
                      (isNumericStatus && isValidLength) ||
                      MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_EIN_VALIDATION
                    );
                  }
                  return true;
                },
              },
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  EIN *
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter ein"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...field}
                />
                {errors.ein && (
                  <FormHelperText error>
                    {errors?.ein?.message as string}
                  </FormHelperText>
                )}
              </div>
            )}
          />

          <Controller
            name="npiNumber"
            control={control}
            defaultValue={
              props.formData?.taxEntity.npiNumber
                ? props.formData.taxEntity.npiNumber
                : ""
            }
            rules={{
              validate: {
                isNumericAndLength: (value) => {
                  if (value) {
                    const isNumericStatus = isNumeric.test(value);
                    const isValidLength =
                      value.length === 10 || value.length === 15;
                    return (
                      (isNumericStatus && isValidLength) ||
                      MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_NPI_NUMBER_VALIDATION
                    );
                  }
                  return true;
                },
              },
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  NPI Number
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter npi number"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...field}
                />
                {errors.npiNumber && (
                  <FormHelperText error>
                    {errors?.npiNumber?.message as string}
                  </FormHelperText>
                )}
              </div>
            )}
          />

          <Box className={style.modalHeader} sx={{ marginTop: 2 }}>
            <Typography
              className={style.modalHeading}
              variant="h6"
              component="h4"
            >
              Contact Details
            </Typography>
          </Box>

          <Controller
            name="addressLine1"
            control={control}
            defaultValue={
              props.formData?.AddressLine1 ? props.formData.AddressLine1 : ""
            }
            rules={{
              required:
                MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_ADDRESS_LINE1_REQUIRED,
              maxLength: {
                value: 350,
                message:
                  MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_ADDRESS_LINE1_LENGTH,
              },
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Address Line 1 *
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter address line 1"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  {...field}
                />
                {errors.addressLine1 && (
                  <FormHelperText error>
                    {errors?.addressLine1?.message as string}
                  </FormHelperText>
                )}
              </div>
            )}
          />
          <Controller
            name="addressLine2"
            control={control}
            defaultValue={
              props.formData?.address?.addressLine2
                ? props.formData?.address?.addressLine2
                : ""
            }
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Address Line 2
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter address line 2"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  {...field}
                />
              </div>
            )}
          />

          <Controller
            name="addressLine3"
            control={control}
            defaultValue={
              props.formData?.address?.addressLine3
                ? props.formData?.address?.addressLine3
                : ""
            }
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Address Line 3
                </InputLabel>
                <CustomTextField
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter address line 3"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  {...field}
                />
                {errors.name && (
                  <FormHelperText error>
                    {errors?.addressLine3?.message as string}
                  </FormHelperText>
                )}
              </div>
            )}
          />

          <Controller
            name="zipCode"
            control={control}
            defaultValue={props.formData?.zipCode ? props.formData.zipCode : ""}
            rules={{
              required: MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_ZIP_CODE_REQUIRED,
              pattern: {
                value: isZipcodeValidRegex,
                message:
                  MASTER_SETUP_ERROR_MESSAGE.TAX_ENTITY_ZIP_CODE_VALIDATION,
              },
            }}
            render={({ field, fieldState }) => (
              <div>
                <InputLabel className={style.inputLabel} htmlFor="addTaxEntity">
                  Zip Code *
                </InputLabel>
                <CustomTextField
                  {...field}
                  margin="normal"
                  variant="outlined"
                  fullWidth
                  id="addTaxEntity"
                  placeholder="Enter zip code"
                  error={!!fieldState?.error}
                  className={style.textInput}
                  type="text"
                  onKeyDown={blockInvalidChar}
                  value={maskedZipCode}
                  onChange={(e) => {
                    setMaskedZipCode(e.target.value);
                    const unMaskedValue = e.target.value.replace(/-/g, "");
                    field.onChange({
                      ...e,
                      target: { ...e.target, value: unMaskedValue },
                    });
                  }}
                  InputProps={{
                    inputComponent: ZipCodeMask as any,
                  }}
                />
                {errors.zipCode && (
                  <FormHelperText error>
                    {errors?.zipCode?.message as string}
                  </FormHelperText>
                )}
              </div>
            )}
          />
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

export default AddNewTaxEntityModal;
