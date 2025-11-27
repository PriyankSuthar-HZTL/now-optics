import {
  AlertColor,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./modal.module.scss";
import {
  GetShippingModeMasterLookup,
  UpdateShippingMode,
} from "@/service/getDataForOperationCommandCenter";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  isMobileNumberValidRegex,
  isZipcodeValidRegex,
  SHIPPING_MODE,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import {
  DropDownActionDTO,
  OCCShippingAddressForm,
  ShippingModeChangePayload,
} from "@/types/operationProcess.types";
import { Controller, useForm } from "react-hook-form";
import { ValidateZipCode } from "@root/host/src/service/common.service";
import { ValidationMessages } from "@/utils/utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface Props {
  handleClose: (data: boolean) => void;
  orderId: number | undefined;
  shippingAddressForm: OCCShippingAddressForm | null;
  shippingMode: string;
  CanBeShippedToStore?: boolean;
  CanBeShippedToPatient?: boolean;
  IsPaymentDue?: boolean;
}

function ChangeShippingModel(props: Props) {
  const [cities, setCities] = useState<string[]>([]);
  const [shippingMode, setShippingMode] = useState<string>();
  const [showZipCodeInfo, setShowZipCodeInfo] = useState(false);
  const [zipCode, setZipCode] = useState(
    props.shippingAddressForm?.ZipCode ? props.shippingAddressForm.ZipCode : ""
  );
  const [shippingData, setShippingData] = useState<DropDownActionDTO[]>();
  const [shippingModeId, setShippingModeId] = useState<number>();

  const { showSnackBar } = useSnackBar();
  const methods = useForm<OCCShippingAddressForm>({
    mode: "all",
    defaultValues: props.shippingAddressForm
      ? props.shippingAddressForm
      : {
          FirstName: "",
          LastName: "",
          Email: "",
          ZipCode: "",
          PhoneNumber: "",
          ShippingAddressLine1: "",
          ShippingAddressLine2: "",
          ShippingZipCode: "",
          ShippingCounty: "",
          ShippingCity: "",
          ShippingStateCode: "",
          ShippingCountryCode: "",
        },
    reValidateMode: "onChange",
  });

  const registerFormValidation = () => {
    methods.register("FirstName", {
      maxLength: {
        value: 100,
        message: ValidationMessages.maxLength("first name", 100).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("first name").message,
      },
      validate: (data) => {
        return data.trim()
          ? true
          : ValidationMessages.custom("first name").message;
      },
    });

    methods.register("LastName", {
      maxLength: {
        value: 100,
        message: ValidationMessages.maxLength("last name", 100).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("last name").message,
      },
      validate: (data) => {
        return data.trim()
          ? true
          : ValidationMessages.custom("last name").message;
      },
    });

    //Address Line 1
    methods.register("ShippingAddressLine1", {
      required: {
        value: true,
        message: ValidationMessages.required("address line 1").message,
      },
      validate: (data) => {
        return data?.trim()
          ? true
          : ValidationMessages.custom("address line 1").message;
      },
    });
    // Zip Code
    methods.register("ZipCode", {
      required: {
        value: true,
        message: ValidationMessages.required("zip code").message,
      },
      validate: (data) =>
        isZipcodeValidRegex.test(data) ||
        ValidationMessages.custom("zip code").message,
      onChange: (event) => setZipCode(event.target.value),
    });

    methods.register("ShippingCity", {
      required: {
        value: true,
        message: ValidationMessages.required("city").message,
      },
    });

    // Phone Number
    methods.register("PhoneNumber", {
      validate: (phoneNumber) =>
        phoneNumber
          ? isMobileNumberValidRegex.test(phoneNumber) ||
            ValidationMessages.custom("phone number").message
          : true,
    });
    //Email
    methods.register("Email", {
      required: {
        value: true,
        message: ValidationMessages.required("email address").message,
      },
    });

    methods.register("ShippingStateCode", {
      maxLength: {
        value: 2,
        message: ValidationMessages.maxLength("state code", 2).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("state code").message,
      },
    });

    methods.register("ShippingCountryCode", {
      maxLength: {
        value: 3,
        message: ValidationMessages.maxLength("country code", 3).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("country code").message,
      },
    });

    methods.register("ShippingCounty", {
      required: {
        value: true,
        message: ValidationMessages.required("county").message,
      },
    });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedShippingModeValue = (event.target as HTMLInputElement).value;
    if (props.IsPaymentDue) {
      showSnackBar(
        ERROR_MESSAGE.OCC_PAYMENT_FAIL,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      props.handleClose(false);
      return;
    }
    setShippingMode(selectedShippingModeValue);
    if (shippingData) {
      if (selectedShippingModeValue === SHIPPING_MODE.PATIENT_PICKUP) {
        setShippingModeId(
          shippingData.find((data) => data.Code === "ShippingToPatient")?.Id
        );
      } else {
        setShippingModeId(
          shippingData.find((data) => data.Code === "Pickup")?.Id
        );
      }
    }
  };

  const zipCodeHandler = () => {
    const zipCode = methods.getValues("ZipCode");
    if (zipCode && isZipcodeValidRegex.test(zipCode)) {
      ValidateZipCode(zipCode)
        .then((resp) => {
          let data: any = resp.data.Result;
          setShowZipCodeInfo(true);
          methods.setValue("ShippingCountryCode", data.CountryCode);
          methods.setValue("ShippingStateCode", data.StateCode);
          methods.setValue("ShippingCounty", data.CountyName);
          if (data.AddressCityZip?.CitiesNameList.length <= 1) {
            setCities([]);
            methods.setValue(
              "ShippingCity",
              data.AddressCityZip?.CitiesNameList[0]
            );
          } else {
            methods.setValue(
              "ShippingCity",
              data.AddressCityZip?.CitiesNameList[0]
            );
            setCities(data.AddressCityZip?.CitiesNameList);
          }
          methods.clearErrors("ShippingCity");
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          setShowZipCodeInfo(false);
        });
    } else {
      methods.setValue("ShippingCountryCode", "");
      methods.setValue("ShippingStateCode", "");
      methods.setValue("ShippingCounty", "");
      methods.setValue("ShippingCounty", "");
      setShowZipCodeInfo(false);
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (zipCode) {
      timer = setTimeout(() => {
        zipCodeHandler();
      }, 500);
    } else {
      setShowZipCodeInfo(false);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [zipCode]);

  const onSubmit = (data: OCCShippingAddressForm) => {
    if (shippingModeId) {
      const payload: ShippingModeChangePayload = {
        ShippingModeId: shippingModeId,
      };

      if (shippingMode === SHIPPING_MODE.PATIENT_PICKUP) {
        payload.ShippingAddress = {
          ShippingAddressLine1: data.ShippingAddressLine1,
          ShippingAddressLine2: data.ShippingAddressLine2,
          ShippingAddressLine3: "",
          ShippingZipCode: data.ZipCode,
          ShippingCounty: data.ShippingCounty,
          ShippingCity: data.ShippingCity,
          ShippingStateCode: data.ShippingStateCode,
          ShippingCountryCode: data.ShippingCountryCode,
        };
      }
      UpdateShippingMode(props.orderId?.toString()!, payload)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleClose(true);
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };

  const getMasterLookupShippingModeDetails = () => {
    GetShippingModeMasterLookup()
      .then((resp) => {
        const shippingData = resp.data.Result as DropDownActionDTO[];
        setShippingData(shippingData);
        if (props.shippingMode === SHIPPING_MODE.PATIENT_PICKUP) {
          setShippingModeId(
            shippingData.find((data) => data.Code === "ShippingToPatient")?.Id
          );
        } else {
          setShippingModeId(
            shippingData.find((data) => data.Code === "Pickup")?.Id
          );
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

  useEffect(() => {
    setShippingMode(props.shippingMode);
    registerFormValidation();
    getMasterLookupShippingModeDetails();
  }, []);

  return (
    <div className={style.changeShippingModalMainBox}>
      <Box className={style.changeShippingModalHeaderWrapper}>
        <Box className={style.changeShippingModalHeader}>Shipping Mode</Box>
        <Button
          className={style.crossBtn}
          onClick={() => props.handleClose(false)}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.changeShippingModalContainer}>
        <Box className={style.formRadioTabContainer}>
          {shippingMode && (
            <FormControl>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={shippingMode}
                onChange={handleChange}
              >
                <FormControlLabel
                  value={SHIPPING_MODE.STORE_PICKUP}
                  control={<Radio />}
                  label="Ship To Store"
                  disabled={!props.CanBeShippedToStore}
                />
                <FormControlLabel
                  value={SHIPPING_MODE.PATIENT_PICKUP}
                  control={<Radio />}
                  label="Ship To Patient"
                  disabled={!props.CanBeShippedToPatient}
                />
              </RadioGroup>
            </FormControl>
          )}
        </Box>
        {shippingMode === SHIPPING_MODE.PATIENT_PICKUP && (
          <Box className={style.shippingFormContainer} component={"form"}>
            <Typography className={style.formTitle} component={"h3"}>
              Shipping Address
            </Typography>
            <Box className={style.shippingForm}>
              <Box className={style.formGroup}>
                <Controller
                  name="FirstName"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="message"
                        placeholder="First Name"
                        name="FirstName"
                        className={`${style.textInput} ${style.disabled}`}
                        disabled={true}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="PhoneNumber"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="message"
                        placeholder="Phone Number"
                        name="note"
                        className={`${style.textInput} ${style.disabled}`}
                        disabled={true}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="ShippingAddressLine1"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="add1"
                        placeholder="Address Line 1"
                        name="add1"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="ZipCode"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="zip"
                        placeholder="Zip Code"
                        name="zip"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="ShippingStateCode"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="state"
                        placeholder="State"
                        name="state"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="ShippingCountryCode"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="country"
                        placeholder="Country"
                        name="country"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <Box className={style.formGroup}>
                <Controller
                  name="LastName"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="lastname"
                        placeholder="Last Name"
                        name="lastname"
                        className={`${style.textInput} ${style.disabled}`}
                        disabled={true}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="Email"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="email"
                        placeholder="Email"
                        name="email"
                        className={`${style.textInput} ${style.disabled}`}
                        disabled={true}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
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
                  name="ShippingAddressLine2"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="add2"
                        placeholder="Address Line 2"
                        name="add2"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                {cities.length > 1 ? (
                  <Controller
                    name={"ShippingCity"}
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <div>
                        <Select
                          fullWidth
                          className={style.selectInput}
                          displayEmpty
                          value={field.value}
                          renderValue={(value: any) => {
                            const option: any = cities
                              .map((city) => ({ Id: city, Description: city }))
                              .find(({ Id }) => Id === value);
                            return option || "Select Cities";
                          }}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!fieldState?.error}
                        >
                          {cities
                            .map((city) => ({ Id: city, Description: city }))
                            .map((option) => (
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
                ) : (
                  <Controller
                    name="ShippingCity"
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <div>
                        <TextField
                          margin="normal"
                          variant="outlined"
                          fullWidth
                          id="city"
                          placeholder="City"
                          name="city"
                          className={style.textInput}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={!!fieldState.error}
                        />
                        {!!fieldState?.error && (
                          <FormHelperText className={style.error}>
                            {fieldState?.error?.message}
                          </FormHelperText>
                        )}
                      </div>
                    )}
                  />
                )}

                <Controller
                  name="ShippingCounty"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <div>
                      <TextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="county"
                        placeholder="County"
                        name="county"
                        className={style.textInput}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={!!fieldState.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
            </Box>
          </Box>
        )}
        <Box>
          <Button
            className={style.occActionBtn}
            onClick={methods.handleSubmit(onSubmit)}
          >
            Save
          </Button>
        </Box>
      </Box>
    </div>
  );
}

export default ChangeShippingModel;
