import React, { useEffect } from "react";
import Image from "next/image";

import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormHelperText,
  AlertColor,
  Button,
  Tooltip,
} from "@mui/material";

import {
  isZipcodeValidRegex,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";

import plusIcon from "../../../../../../../assets/Images/icons/plus.svg";
import minusIcon from "../../../../../../../assets/Images/icons/minus.svg";
import style from "./AddNewStoreContactForm.module.scss";
import {
  SelectOption,
  CountryCodeSelectOption,
  ZipCodeDetailsDTO,
} from "@/types/Store.types";

import { useSnackBar } from "../../../../../contexts/Snackbar/SnackbarContext";

import {
  AddNewStoreAddressConstants,
  AddNewStoreConstants,
  AddNewStoreContactFormTriggerKeys,
  AddNewStorePhoneConstants,
} from "@/constants/store.constants";

import {
  GetAllIsdCode,
  GetAllPhoneNumberType,
  GetAddressByZipCode,
  UpdateStoreContactDetails,
  UpdateStorePhoneDetails,
} from "@/service/store.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ZipCodeMask } from "@/components/common/ZipCodeMask/ZipCodeMask";
import PhoneNumberComp from "./PhoneNumberComp";
import { Controller, useFormContext } from "react-hook-form";
import { normalizeWhitespace } from "@root/host/src/utils/common.utils";

const AddNewStoreContactForm = (props: {
  isStoreEditMode?: boolean;
  editStoreId?: number;
  addressIds?: {
    primaryAddressId: number | null;
    billingAddressId: number | null;
  };
  canUpdateStoreAddress: boolean;
  canUpdateStorePhone: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    control,
    setValue,
    setError,
    getValues,
    formState,
    trigger,
    register,
    unregister,
    watch,
    clearErrors,
  } = useFormContext();
  const { isStoreEditMode, editStoreId, addressIds } = props;
  const [phoneTypeSelectOptions, setPhoneTypeSelectOptions] = React.useState<
    SelectOption[]
  >([]);
  const phoneMappings = watch("storePhoneMappings");
  const [isdCodeSelectOptions, setIsdCodeSelectOptions] = React.useState<
    CountryCodeSelectOption[]
  >([]);
  const [primaryZipCodeDetails, setPrimaryZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [billingZipCodeDetails, setBillingZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [primaryCityList, setPrimaryCityList] = React.useState<string[]>([]);
  const [billingCityList, setBillingCityList] = React.useState<string[]>([]);
  const [primaryStateId, setPrimaryStateId] = React.useState<number | null>(
    null
  );
  const [billingStateId, setBillingStateId] = React.useState<number | null>(
    null
  );
  const [maskedPrimaryAddressZipCode, setMaskedPrimaryAddressZipCode] =
    React.useState<string>(getValues("primaryAddress.zipCode") || "");
  const [maskedBillingAddressZipCode, setMaskedBillingAddressZipCode] =
    React.useState<string>(getValues("billingAddress.ZipCode") || "");

  const getPhoneTypeSelectOptions = async () => {
    GetAllPhoneNumberType()
      .then((res) => {
        const data = res?.data?.Result;
        setPhoneTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getAllIsdCodeSelectOptions = async () => {
    GetAllIsdCode()
      .then((res) => {
        const data = res?.data?.Result;
        setIsdCodeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleAddPhoneNo = () => {
    const currentPhoneNumbers = getValues("storePhoneMappings");
    const newPhoneNumbers = [
      ...currentPhoneNumbers,
      {
        Id: 0,
        PhoneTypeId: "",
        IsdCode: "",
        PhoneNumber: "",
        StoreId: editStoreId!,
      },
    ];

    // Set the updated phone numbers in state
    setValue("storePhoneMappings", newPhoneNumbers);

    // Register the new fields only
    const newIndex = currentPhoneNumbers.length; // Index of the new phone number
    register(`storePhoneMappings[${newIndex}].PhoneTypeId`, {
      required: {
        value: true,
        message: "Please select phone type",
      },
    });
    register(`storePhoneMappings[${newIndex}].IsdCode`, {
      required: {
        value: true,
        message: "Please select phone type",
      },
    });
    register(`storePhoneMappings[${newIndex}].PhoneNumber`, {
      required: {
        value: true,
        message: "Please select phone type",
      },
    });
  };
  const primaryZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setMaskedPrimaryAddressZipCode(value);
    const unMaskedValue = value.replace(/-/g, "");
    setValue(`primaryAddress.${name}`, unMaskedValue);
    if (isZipcodeValidRegex.test(unMaskedValue as string)) {
      GetAddressByZipCode(unMaskedValue)
        .then((res) => {
          const result = res?.data?.Result;
          setPrimaryZipCodeDetails(result);
          clearErrors("primaryAddress.zipcode");
          const city =
            result?.AddressCityZip?.CitiesNameList.length === 1
              ? getValues("primaryAddress.city") ||
                result?.AddressCityZip?.CitiesNameList[0]
              : result?.AddressCityZip?.CitiesNameList.find(
                  (city: string) => city === getValues("primaryAddress.city")
                ) || "";
          const state = result?.StateName;
          const country = result?.CountryName;
          setPrimaryStateId(result?.StateId);
          setPrimaryCityList(result?.AddressCityZip?.CitiesNameList);
          setValue("primaryAddress", {
            ...getValues("primaryAddress"),
            city: city,
            state: state,
            country: country,
          });
        })
        .catch((error) => {
          showSnackBar(
            error?.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      setPrimaryZipCodeDetails(null);
      setValue("primaryAddress", {
        ...getValues("primaryAddress"),
        city: "",
        state: "",
        country: "",
      });
    }
  };

  const billingZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target as HTMLInputElement;
    setMaskedBillingAddressZipCode(value);
    const unMaskedValue = value.replace(/-/g, "");
    setValue(`billingAddress.ZipCode`, unMaskedValue);
    if (isZipcodeValidRegex.test(unMaskedValue as string)) {
      GetAddressByZipCode(unMaskedValue)
        .then((res) => {
          const result = res?.data?.Result;
          setBillingZipCodeDetails(result);
          const city =
            result?.AddressCityZip?.CitiesNameList.length === 1
              ? getValues("billingAddress.City") ||
                result?.AddressCityZip?.CitiesNameList[0]
              : result?.AddressCityZip?.CitiesNameList.find(
                  (city: string) => city === getValues("billingAddress.City")
                ) || "";
          const state = result?.StateName;
          const country = result?.CountryName;
          setBillingStateId(result?.StateId);
          setBillingCityList(result?.AddressCityZip?.CitiesNameList);
          setValue("billingAddress", {
            ...getValues("billingAddress"),
            City: city,
            State: state,
            Country: country,
          });
        })
        .catch((error) => {
          showSnackBar(
            error?.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      setBillingZipCodeDetails(null);
      setValue("billingAddress", {
        ...getValues("billingAddress"),
        City: "",
        State: "",
        Country: "",
      });
    }
  };

  const zipCodeUpdate = () => {
    const primaryZipCode = getValues("primaryAddress.zipCode");
    const billingZipCode = getValues("billingAddress.ZipCode");
    if (isStoreEditMode && (primaryZipCode || billingZipCode)) {
      if (primaryZipCode && billingZipCode) {
        primaryZipCodeChange({
          target: {
            name: "zipCode",
            value: primaryZipCode,
          },
        } as React.ChangeEvent<HTMLInputElement>);
        billingZipCodeChange({
          target: {
            name: "zipCode",
            value: billingZipCode,
          },
        } as React.ChangeEvent<HTMLInputElement>);
      } else if (primaryZipCode) {
        primaryZipCodeChange({
          target: {
            name: "zipCode",
            value: primaryZipCode,
          },
        } as React.ChangeEvent<HTMLInputElement>);
      } else if (billingZipCode) {
        billingZipCodeChange({
          target: {
            name: "zipCode",
            value: billingZipCode,
          },
        } as React.ChangeEvent<HTMLInputElement>);
      }
    }
  };

  const handleUpdateStore = async () => {
    const isFormValid = await trigger(AddNewStoreContactFormTriggerKeys);
    if (!isFormValid) {
      showSnackBar(
        AddNewStoreConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const updatedStoreContactData = {
      primaryAddress: {
        ...getValues("primaryAddress"),
        id: addressIds?.primaryAddressId,
        stateId: primaryStateId,
        addressLine1: normalizeWhitespace(
          getValues("primaryAddress.addressLine1")
        ),
        addressLine2: normalizeWhitespace(
          getValues("primaryAddress.addressLine2")
        ),  
      },
      billingAddress: {
        ...getValues("billingAddress"),
        id: addressIds?.billingAddressId,
        stateId: billingStateId,
        zipCode: getValues("billingAddress.ZipCode"),
        addressLine1: normalizeWhitespace(getValues("billingAddress.AddressLine1")),
        addressLine2: normalizeWhitespace(
          getValues("billingAddress.AddressLine2")
        ),
        city: getValues("billingAddress.City"),
      },
    };
    UpdateStoreContactDetails(updatedStoreContactData)
      .then((res) => {
        const data = res?.data?.SuccessMessage;
        showSnackBar(data, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleUpdateStorePhoneDetails = async () => {
    const storePhoneMappings = getValues("storePhoneMappings");
    const triggerFields = storePhoneMappings.flatMap(
      (phone: any, i: number) => [
        `storePhoneMappings[${i}].PhoneTypeId`,
        `storePhoneMappings[${i}].IsdCode`,
        `storePhoneMappings[${i}].PhoneNumber`,
      ]
    );
    const isFormValid = await trigger(triggerFields);
    if (!isFormValid) {
      showSnackBar(
        AddNewStoreConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const phones = getValues("storePhoneMappings");
    const updatedStorePhoneData = {
      StoreId: editStoreId,
      storePhoneMappingModels: phones.map(
        (phone: {
          Id: number;
          PhoneTypeId: string;
          IsdCode: string;
          PhoneNumber: string;
          StoreId: number;
        }) => ({
          Id: phone.Id,
          PhoneTypeId: phone.PhoneTypeId,
          IsdCode: phone.IsdCode,
          PhoneNumber: phone.PhoneNumber,
          StoreId: phone.StoreId,
        })
      ),
    };

    UpdateStorePhoneDetails(updatedStorePhoneData)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleRemovePhoneNo = (index: number) => {
    const newPhones = getValues("storePhoneMappings");
    newPhones.splice(index, 1);
    setValue("storePhoneMappings", newPhones);
    unregister(`storePhoneMappings[${index}].PhoneTypeId`);
    unregister(`storePhoneMappings[${index}].IsdCode`);
    unregister(`storePhoneMappings[${index}].PhoneNumber`);
  };

  useEffect(() => {
    getPhoneTypeSelectOptions();
    getAllIsdCodeSelectOptions();
  }, []);

  useEffect(() => {
    const cleanUpIdentifier = setTimeout(() => {
      zipCodeUpdate();
    }, 500);

    return () => {
      clearTimeout(cleanUpIdentifier);
    };
  }, [
    getValues("primaryAddress.zipCode"),
    getValues("billingAddress.ZipCode"),
  ]);

  return (
    <div className={style.container}>
      <div className={style.contactForm}>
        {(!isStoreEditMode ||
          (isStoreEditMode && props.canUpdateStoreAddress)) && (
          <Box
            component="form"
            className={style.formContainer}
            noValidate
            data-testid="add-new-store-address-form"
          >
            <Typography className={style.formHeader}>
              Primary Address
            </Typography>
            <div className={style.formAddressInputs}>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressLine1"
                >
                  Address Line 1*
                </InputLabel>
                <Controller
                  name="primaryAddress.addressLine1"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="addNewStorePrimaryAddressLine1"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ADDRESS_LINE_1
                      }
                      name="addressLine1"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-primary-address-line-1"
                      value={field.value || ""}
                      onChange={field.onChange}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressLine2"
                >
                  Address Line 2
                </InputLabel>
                <Controller
                  name="primaryAddress.addressLine2"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStorePrimaryAddressLine2"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ADDRESS_LINE_2
                      }
                      name="addressLine2"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-primary-address-line-2"
                      value={field.value || ""}
                      onChange={field.onChange}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressLandmark"
                >
                  Landmark
                </InputLabel>
                <Controller
                  name="primaryAddress.landmark"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStorePrimaryAddressLandmark"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.LANDMARK
                      }
                      name="landmark"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-primary-address-landmark"
                      value={field.value || ""}
                      onChange={field.onChange}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressZipCode"
                >
                  Zip Code*
                </InputLabel>
                <Controller
                  name="primaryAddress.zipCode"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="addNewStorePrimaryAddressZipCode"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ZIP_CODE
                      }
                      name="zipCode"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-address-zip-code"
                      value={maskedPrimaryAddressZipCode}
                      onChange={(e) => {
                        const unMaskedValue = e.target.value.replace(/-/g, "");
                        primaryZipCodeChange(
                          e as React.ChangeEvent<HTMLInputElement>
                        );
                        field.onChange(unMaskedValue);
                      }}
                      InputProps={{
                        inputComponent: ZipCodeMask as any,
                      }}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              {primaryZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStorePrimaryAddressCity"
                  >
                    City {`${primaryCityList.length > 1 ? "*" : ""}`}
                  </InputLabel>
                  {primaryCityList.length > 1 ? (
                    <>
                      <Controller
                        name="primaryAddress.city"
                        control={control}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              labelId="addNewStorePrimaryAddressCity"
                              name="city"
                              className={style.citySelectInput}
                              displayEmpty
                              value={field.value || ""}
                              onChange={field.onChange}
                              data-testid="primary-city-select"
                              error={!!fieldState.error}
                            >
                              <MenuItem value="" disabled>
                                Select City
                              </MenuItem>
                              {primaryCityList?.map(
                                (option: string, index: number) => {
                                  return (
                                    <MenuItem value={option} key={index}>
                                      {option}
                                    </MenuItem>
                                  );
                                }
                              )}
                            </Select>
                            {fieldState.error && (
                              <FormHelperText className={style.errorHelperText}>
                                {fieldState.error.message}
                              </FormHelperText>
                            )}
                          </>
                        )}
                      />
                    </>
                  ) : (
                    <Controller
                      name="primaryAddress.city"
                      control={control}
                      render={({ field, fieldState }) => (
                        <TextField
                          margin="normal"
                          fullWidth
                          disabled={true}
                          id="addNewStorePrimaryAddressCity"
                          placeholder={
                            AddNewStoreAddressConstants.PLACEHOLDER.CITY
                          }
                          name="city"
                          type="text"
                          className={style.textInput}
                          data-testid="add-new-primary-address-city"
                          value={field.value || ""}
                          onChange={field.onChange}
                          error={!!fieldState.error}
                        />
                      )}
                    />
                  )}
                </Box>
              )}
              {primaryZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStorePrimaryAddressState"
                  >
                    State
                  </InputLabel>
                  <Controller
                    name="primaryAddress.state"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextField
                        margin="normal"
                        fullWidth
                        disabled={true}
                        id="addNewStorePrimaryAddressState"
                        placeholder={
                          AddNewStoreAddressConstants.PLACEHOLDER.STATE
                        }
                        name="state"
                        type="text"
                        className={style.textInput}
                        data-testid="add-new-primary-address-state"
                        value={field.value || ""}
                        onChange={field.onChange}
                        error={!!fieldState.error}
                      />
                    )}
                  />
                </Box>
              )}
              {primaryZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStorePrimaryAddressCountry"
                  >
                    Country
                  </InputLabel>
                  <Controller
                    name="primaryAddress.country"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextField
                        margin="normal"
                        fullWidth
                        disabled={true}
                        id="addNewStorePrimaryAddressCountry"
                        placeholder={
                          AddNewStoreAddressConstants.PLACEHOLDER.COUNTRY
                        }
                        name="country"
                        type="text"
                        className={style.textInput}
                        data-testid="add-new-primary-address-country"
                        value={field.value || ""}
                        onChange={field.onChange}
                        error={!!fieldState.error}
                      />
                    )}
                  />
                </Box>
              )}
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressLatitude"
                >
                  Latitude
                </InputLabel>
                <Controller
                  name="primaryAddress.latitude"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStorePrimaryAddressLatitude"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.LATITUDE
                      }
                      name="latitude"
                      type="number"
                      className={style.textInput}
                      data-testid="add-new-primary-address-latitude"
                      value={field.value || ""}
                      // onChange={field.onChange}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        const longitude = getValues("primaryAddress.longitude");
                        if (!e.target.value || !longitude) {
                          clearErrors("primaryAddress.longitude");
                        }
                      }}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStorePrimaryAddressLongitude"
                >
                  Longitude
                </InputLabel>
                <Controller
                  name="primaryAddress.longitude"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStorePrimaryAddressLongitude"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.LONGITUDE
                      }
                      name="longitude"
                      type="number"
                      className={style.textInput}
                      data-testid="add-new-primary-address-longitude"
                      value={field.value || ""}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        const latitude = getValues("primaryAddress.latitude");
                        if (!e.target.value || !latitude) {
                          clearErrors("primaryAddress.latitude");
                        }
                      }}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
            </div>
            {isStoreEditMode ? (
              <Button
                className={`rightAlignedActionBtn ${style.updateButton}`}
                data-testid="add-new-store-modal-open-button"
                onClick={handleUpdateStore}
              >
                UPDATE
              </Button>
            ) : null}
          </Box>
        )}

        {(!isStoreEditMode ||
          (isStoreEditMode && props.canUpdateStorePhone)) && (
          <Box
            component="form"
            className={style.formContainer}
            noValidate
            data-testid="add-new-store-phone-form"
          >
            <div className={style.formHeading}>
              <Typography>Phone Number</Typography>
              <Tooltip title="Add Phone Number" placement="top">
                <Image
                  src={plusIcon}
                  alt="increase-quantity"
                  height={20}
                  width={20}
                  onClick={handleAddPhoneNo}
                  className={style.addPhoneIcon}
                />
              </Tooltip>
            </div>
            {phoneMappings.map((phone: any, index: number) => {
              return (
                <Box key={index} className={style.phoneFromInputs}>
                  <Box className={style.fieldWrapper}>
                    <div className={style.formFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="addNewStorePhoneType"
                      >
                        Type*
                      </InputLabel>
                      <Controller
                        name={`storePhoneMappings[${index}].PhoneTypeId`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              required
                              labelId="addNewStorePhoneType"
                              id="addNewStorePhoneType"
                              name="type"
                              className={style.selectInput}
                              value={field.value || ""}
                              onChange={field.onChange}
                              data-testid="add-new-store-phone-type"
                              displayEmpty
                              error={!!fieldState.error}
                            >
                              <MenuItem value="" disabled>
                                {AddNewStorePhoneConstants.PLACEHOLDER.TYPE}
                              </MenuItem>
                              {phoneTypeSelectOptions?.map(
                                (option: SelectOption) => {
                                  return (
                                    <MenuItem value={option.Id} key={option.Id}>
                                      {option.Description}
                                    </MenuItem>
                                  );
                                }
                              )}
                            </Select>
                            {fieldState.error && (
                              <FormHelperText className={style.errorHelperText}>
                                {fieldState.error.message}
                              </FormHelperText>
                            )}
                          </>
                        )}
                      />
                    </div>
                  </Box>
                  <Box className={style.fieldWrapper}>
                    <div className={style.formFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="addNewStorePhoneIsd"
                      >
                        ISD*
                      </InputLabel>
                      <Controller
                        name={`storePhoneMappings[${index}].IsdCode`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              required
                              labelId="addNewStorePhoneIsd"
                              id="addNewStorePhoneIsd"
                              name="isdCode"
                              className={style.selectInput}
                              value={field.value || ""}
                              placeholder={
                                AddNewStorePhoneConstants.PLACEHOLDER.ISD_CODE
                              }
                              onChange={field.onChange}
                              data-testid="add-new-store-phone-isd"
                              displayEmpty
                              error={!!fieldState.error}
                            >
                              <MenuItem value={""} disabled>
                                {AddNewStorePhoneConstants.PLACEHOLDER.ISD_CODE}
                              </MenuItem>
                              {isdCodeSelectOptions?.map(
                                (option: CountryCodeSelectOption) => {
                                  return (
                                    <MenuItem
                                      value={option.IsdCode}
                                      key={option.IsdCode}
                                    >
                                      {`${option.IsdCode} (${option.Code})`}
                                    </MenuItem>
                                  );
                                }
                              )}
                            </Select>
                            {fieldState.error && (
                              <FormHelperText className={style.errorHelperText}>
                                {fieldState.error.message}
                              </FormHelperText>
                            )}
                          </>
                        )}
                      />
                    </div>
                  </Box>
                  <Box className={style.fieldWrapper}>
                    <div className={style.formFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="addNewStorePhoneNumber"
                      >
                        Mobile Number*
                      </InputLabel>
                      <Controller
                        name={`storePhoneMappings[${index}].PhoneNumber`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <>
                            <PhoneNumberComp
                              id="addNewStorePhoneNumber"
                              placeholder={
                                AddNewStorePhoneConstants.PLACEHOLDER
                                  .MOBILE_NUMBER
                              }
                              name="mobileNumber"
                              type="tel"
                              className={style.textInput}
                              index={index}
                              value={field.value || ""}
                              error={!!fieldState.error}
                              helperText={
                                fieldState.error && fieldState.error.message
                              }
                            />
                          </>
                        )}
                      />
                    </div>
                  </Box>
                  {index !== 0 ? (
                    <Box className={style.imgContainer}>
                      <Tooltip title="Remove Phone Number" placement="top">
                        <Image
                          src={minusIcon}
                          alt="decrese-quantity"
                          height={20}
                          width={20}
                          className={style.removePhoneIcon}
                          onClick={() => handleRemovePhoneNo(index)}
                        />
                      </Tooltip>
                    </Box>
                  ) : null}
                </Box>
              );
            })}

            {isStoreEditMode ? (
              <Button
                className={`rightAlignedActionBtn ${style.updateButton}`}
                data-testid="add-new-store-modal-open-button"
                onClick={handleUpdateStorePhoneDetails}
              >
                UPDATE
              </Button>
            ) : null}
          </Box>
        )}
      </div>

      {(!isStoreEditMode ||
        (isStoreEditMode && props.canUpdateStoreAddress)) && (
        <div className={style.contactForm}>
          <Box
            component="form"
            className={style.formContainer}
            noValidate
            data-testid="add-new-store-billing-address-form"
          >
            <Typography className={style.formHeader}>
              Billing Address
            </Typography>
            <div className={style.formAddressInputs}>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStoreBillingAddressLine1"
                >
                  Address Line 1
                </InputLabel>
                <Controller
                  name="billingAddress.AddressLine1"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStoreBillingAddressLine1"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ADDRESS_LINE_1
                      }
                      name="addressLine1"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-billing-address-line-1"
                      value={field.value || ""}
                      onChange={field.onChange}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStoreBillingAddressLine2"
                >
                  Address Line 2
                </InputLabel>
                <Controller
                  name="billingAddress.AddressLine2"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStoreBillingAddressLine2"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ADDRESS_LINE_2
                      }
                      name="addressLine2"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-billing-address-line-2"
                      value={field.value || ""}
                      onChange={field.onChange}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStoreBillingAddressZipCode"
                >
                  Zip Code
                </InputLabel>
                <Controller
                  name="billingAddress.ZipCode"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStoreBillingAddressZipCode"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.ZIP_CODE
                      }
                      name="zipCode"
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-billing-address-zip-code"
                      value={maskedBillingAddressZipCode}
                      onChange={(e) => {
                        const unMaskedValue = e.target.value.replace(/-/g, "");
                        billingZipCodeChange(
                          e as React.ChangeEvent<HTMLInputElement>
                        );
                        field.onChange(unMaskedValue);
                      }}
                      InputProps={{
                        inputComponent: ZipCodeMask as any,
                      }}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              {billingZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStoreBillingAddressCity"
                  >
                    City {`${billingCityList.length > 1 ? "*" : ""}`}
                  </InputLabel>
                  {billingCityList.length > 1 ? (
                    <>
                      <Controller
                        name="billingAddress.City"
                        control={control}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              labelId="addNewStoreBillingAddressCity"
                              name="city"
                              className={style.citySelectInput}
                              displayEmpty
                              value={field.value || ""}
                              onChange={field.onChange}
                              data-testid="billing-city-select"
                              error={!!fieldState.error}
                            >
                              <MenuItem value="" disabled>
                                Select City
                              </MenuItem>
                              {billingCityList?.map(
                                (option: string, index: number) => {
                                  return (
                                    <MenuItem value={option} key={index}>
                                      {option}
                                    </MenuItem>
                                  );
                                }
                              )}
                            </Select>
                            {fieldState.error && (
                              <FormHelperText className={style.errorHelperText}>
                                {fieldState.error.message}
                              </FormHelperText>
                            )}
                          </>
                        )}
                      />
                    </>
                  ) : (
                    <Controller
                      name="billingAddress.City"
                      control={control}
                      render={({ field, fieldState }) => (
                        <TextField
                          margin="normal"
                          fullWidth
                          disabled={true}
                          id="addNewStoreBillingAddressCity"
                          placeholder={
                            AddNewStoreAddressConstants.PLACEHOLDER.CITY
                          }
                          name="city"
                          type="text"
                          className={style.textInput}
                          data-testid="add-new-billing-address-city"
                          value={field.value || ""}
                          onChange={field.onChange}
                          error={!!fieldState.error}
                        />
                      )}
                    />
                  )}
                </Box>
              )}
              {billingZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStoreBillingAddressState"
                  >
                    State
                  </InputLabel>
                  <Controller
                    name="billingAddress.State"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextField
                        margin="normal"
                        fullWidth
                        disabled={true}
                        id="addNewStoreBillingAddressState"
                        placeholder={
                          AddNewStoreAddressConstants.PLACEHOLDER.STATE
                        }
                        name="state"
                        type="text"
                        className={style.textInput}
                        data-testid="add-new-billing-address-state"
                        value={field.value || ""}
                        onChange={field.onChange}
                        error={!!fieldState.error}
                      />
                    )}
                  />
                </Box>
              )}
              {billingZipCodeDetails && (
                <Box className={style.fieldWrapper}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewStoreBillingAddressCountry"
                  >
                    Country
                  </InputLabel>
                  <Controller
                    name="billingAddress.Country"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextField
                        margin="normal"
                        fullWidth
                        disabled={true}
                        id="addNewStoreBillingAddressCountry"
                        placeholder={
                          AddNewStoreAddressConstants.PLACEHOLDER.COUNTRY
                        }
                        name="country"
                        type="text"
                        className={style.textInput}
                        data-testid="add-new-billing-address-country"
                        value={field.value || ""}
                        onChange={field.onChange}
                        error={!!fieldState.error}
                      />
                    )}
                  />
                </Box>
              )}
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStoreBillingAddressLatitude"
                >
                  Latitude
                </InputLabel>
                <Controller
                  name="billingAddress.Latitude"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStoreBillingAddressLatitude"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.LATITUDE
                      }
                      name="latitude"
                      type="number"
                      className={style.textInput}
                      data-testid="add-new-billing-address-latitude"
                      value={field.value || ""}
                      error={!!fieldState.error}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        const longitude = getValues("billingAddress.Longitude");
                        if (!e.target.value || !longitude) {
                          clearErrors("billingAddress.Longitude");
                        }
                      }}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
              <Box className={style.fieldWrapper}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewStoreBillingAddressLongitude"
                >
                  Longitude
                </InputLabel>
                <Controller
                  name="billingAddress.Longitude"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextField
                      margin="normal"
                      fullWidth
                      id="addNewStoreBillingAddressLongitude"
                      placeholder={
                        AddNewStoreAddressConstants.PLACEHOLDER.LONGITUDE
                      }
                      name="longitude"
                      type="number"
                      className={style.textInput}
                      data-testid="add-new-billing-address-longitude"
                      value={field.value || ""}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        const latitude = getValues("primaryAddress.Latitude");
                        if (!e.target.value || !latitude) {
                          clearErrors("primaryAddress.Latitude");
                        }
                      }}
                      error={!!fieldState.error}
                      helperText={fieldState.error && fieldState.error.message}
                    />
                  )}
                />
              </Box>
            </div>
          </Box>
        </div>
      )}
    </div>
  );
};

export default AddNewStoreContactForm;
