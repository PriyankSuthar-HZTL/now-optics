import {
  PatientDetailsType,
  ZipCodeDetailsDTO,
  checkoutAddressFormProps,
} from "@/types/Checkout.types";
import React, { useState, useEffect } from "react";
import styles from "./AddressForm.module.scss";
import {
  DATE_FORMAT,
  INPUT_MASK,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import { FORM_ERROR_MESSAGES } from "@/constants/checkout.constants";
import { isZipcodeValidRegex } from "@root/host/src/constants/common.constants";
import { ShippingModeCode } from "@/constants/productDetail.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  getAddressByZipCode,
  getMyAccountProfileData,
  getPatient,
} from "@/service/order.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

const AddressForm = ({
  userType,
  shipTo,
  addressData,
  setAddressData,
  billingAddressData,
  setBillingAddressData,
  isSameBillingAddress,
  setIsSameBillingAddress,
  setHasFormError,
  patientId,
  cartHasEasyReorderSubscription,
}: checkoutAddressFormProps) => {
  const { showSnackBar } = useSnackBar();
  const [patientData, setPatientData] = useState<PatientDetailsType>();
  const [shippingZipCodeDetails, setShippingZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [shippingCityList, setShippingCityList] = React.useState<string[]>([]);
  const [billingZipCodeDetails, setBillingZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [billingCityList, setBillingCityList] = React.useState<string[]>([]);
  const [formattedMobileNumber, setFormattedMobileNumber] = useState("");

  useEffect(() => {
    if (patientId) {
      getPatientInformation(patientId?.toString());
    }
  }, [patientId]);

  useEffect(() => {
    setAddressData({
      firstName: {
        value: patientData?.FirstName || "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_FIRSTNAME,
      },
      lastName: {
        value: patientData?.LastName || "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_LASTNAME,
      },
      mobile: {
        value: patientData?.PrimaryPhoneNo.PhoneNumber || "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_NUMBER,
      },
      email: {
        value: patientData?.Email || "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_EMAIL,
      },
      addressLine1: {
        value: patientData?.ShippingAddress
          ? (patientData?.ShippingAddress?.AddressLine1 as string)
          : "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
      },
      addressLine2: {
        value: patientData?.ShippingAddress
          ? (patientData?.ShippingAddress?.AddressLine2 as string)
          : "",
        error: false,
        errorMessage: "",
      },
      zipcode: {
        value: patientData?.ShippingAddress
          ? (patientData?.ShippingAddress?.ZipCode as string)
          : "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_ZIPCODE,
      },
      city: {
        value: patientData?.ShippingAddress
          ? patientData?.ShippingAddress?.City
          : "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_CITY,
      },
      state: {
        value: patientData?.ShippingAddress
          ? patientData?.ShippingAddress?.State
          : "",
        error: false,
        errorMessage: "",
      },
      county: {
        value: patientData?.ShippingAddress
          ? patientData?.ShippingAddress?.County
          : "",
        error: false,
        errorMessage: "",
      },
      country: {
        value: patientData?.ShippingAddress
          ? patientData?.ShippingAddress?.Country
          : "",
        error: false,
        errorMessage: "",
      },
      gender: {
        value: patientData ? patientData.GenderCode : "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_GENDER,
      },
      dob: {
        value: patientData ? patientData.Dob : "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_DOB,
      },
    });
    setFormattedMobileNumber(
      formatPhoneNumber(
        patientData?.PrimaryPhoneNo.PhoneNumber as string,
        false
      )
    );
  }, [patientData]);

  const getPatientInformation = async (patientId: string) => {
    if (userType === USER_TYPE.ASSOCIATE) {
      getPatient(parseInt(patientId))
        .then((response) => {
          setPatientData(response?.data?.Result);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userType === USER_TYPE.PATIENT) {
      getMyAccountProfileData(parseInt(patientId))
        .then((response) => {
          setPatientData(response?.data?.Result);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleShippingDetailsChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name == "mobile") {
      setFormattedMobileNumber(formatPhoneNumber(value, true));
      const cleanedInput = value.replace(/\D/g, "");
      setAddressData({
        ...addressData,
        [name]: {
          ...addressData[name as keyof typeof addressData],
          value: cleanedInput,
          error: false,
        },
      });
      return;
    }
    setAddressData({
      ...addressData,
      [name]: {
        ...addressData[name as keyof typeof addressData],
        value,
        error: false,
      },
    });
  };

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setBillingAddressData({
      ...billingAddressData,
      [name]: {
        ...billingAddressData[name as keyof typeof billingAddressData],
        value,
        error: false,
      },
    });
  };

  const getShippingZipcodeChange = (value: string) => {
    getAddressByZipCode(value)
      .then((res) => {
        const result = res?.data?.Result;
        setShippingZipCodeDetails(result);
        const city =
          result?.AddressCityZip?.CitiesNameList.length > 1
            ? ""
            : result?.AddressCityZip?.CitiesNameList[0];
        const state = result?.StateName;
        const county = result?.CountyName;
        const country = result?.CountryName;
        setShippingCityList(result?.AddressCityZip?.CitiesNameList);
        setAddressData((prevValues) => ({
          ...prevValues,
          city: { value: city, error: false, errorMessage: "" },
          state: { value: state, error: false, errorMessage: "" },
          county: { value: county, error: false, errorMessage: "" },
          country: { value: country, error: false, errorMessage: "" },
        }));
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const shippingZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setAddressData({
      ...addressData,
      [name]: {
        ...addressData[name as keyof typeof addressData],
        value,
        error: false,
      },
    });
    if (
      shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
      (shipTo === ShippingModeCode.PICKUP && cartHasEasyReorderSubscription)
    ) {
      if (isZipcodeValidRegex.test(value as string)) {
        getShippingZipcodeChange(value);
      } else {
        setShippingZipCodeDetails(null);
        setAddressData((prevValues) => ({
          ...prevValues,
          city: { value: "", error: false, errorMessage: "" },
          state: { value: "", error: false, errorMessage: "" },
          county: { value: "", error: false, errorMessage: "" },
          country: { value: "", error: false, errorMessage: "" },
        }));
      }
    }
  };

  function handleShippingCityChange(
    event: SelectChangeEvent<string>,
    child: React.ReactNode
  ): void {
    const { name, value } = event.target as HTMLInputElement;
    setAddressData({
      ...addressData,
      [name]: {
        ...addressData[name as keyof typeof addressData],
        value,
        error: false,
      },
    });
  }

  const getBillingAddressDataByZipCode = (value: string) => {
    getAddressByZipCode(value)
      .then((res) => {
        const result = res?.data?.Result;
        setBillingZipCodeDetails(result);
        const city =
          result?.AddressCityZip?.CitiesNameList.length > 1
            ? ""
            : result?.AddressCityZip?.CitiesNameList[0];
        const state = result?.StateName;
        const county = result?.CountyName;
        const country = result?.CountryName;
        setBillingCityList(result?.AddressCityZip?.CitiesNameList);
        setBillingAddressData((prevValues) => ({
          ...prevValues,
          city: { value: city, error: false, errorMessage: "" },
          state: { value: state, error: false, errorMessage: "" },
          county: { value: county, error: false, errorMessage: "" },
          country: { value: country, error: false, errorMessage: "" },
        }));
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const billingZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setBillingAddressData({
      ...billingAddressData,
      [name]: {
        ...billingAddressData[name as keyof typeof billingAddressData],
        value,
        error: false,
      },
    });

    if (isZipcodeValidRegex.test(value as string)) {
      getBillingAddressDataByZipCode(value);
    } else {
      setBillingZipCodeDetails(null);
      setBillingAddressData((prevValues) => ({
        ...prevValues,
        city: { value: "", error: false, errorMessage: "" },
        state: { value: "", error: false, errorMessage: "" },
        county: { value: "", error: false, errorMessage: "" },
        country: { value: "", error: false, errorMessage: "" },
      }));
    }
  };

  useEffect(() => {
    if (shipTo === ShippingModeCode.SHIPPING_TO_PATIENT) {
      const zipCode = billingAddressData.zipcode.value;
      if (zipCode && isZipcodeValidRegex.test(zipCode as string)) {
        getShippingZipcodeChange(zipCode);
      }
    }
  }, [shipTo]);

  function handleBillingCityChange(
    event: SelectChangeEvent<string>,
    child: React.ReactNode
  ): void {
    const { name, value } = event.target as HTMLInputElement;
    setBillingAddressData({
      ...billingAddressData,
      [name]: {
        ...billingAddressData[name as keyof typeof billingAddressData],
        value,
        error: false,
      },
    });
  }

  React.useEffect(() => {
    if (isSameBillingAddress) {
      setBillingAddressData(addressData);
      setBillingCityList(shippingCityList);
      setBillingZipCodeDetails(shippingZipCodeDetails);
    }
  }, [isSameBillingAddress, addressData]);

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSameBillingAddress(!isSameBillingAddress);
    if (!e.target.checked) {
      if (patientData) {
        setBillingAddressData({
          firstName: {
            value: patientData?.FirstName || "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
          },
          lastName: {
            value: patientData?.LastName || "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
          },
          mobile: {
            value: patientData?.PrimaryPhoneNo.PhoneNumber || "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
          },
          email: {
            value: patientData?.Email || "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
          },
          addressLine1: {
            value: patientData?.BillingAddress
              ? (patientData?.BillingAddress?.AddressLine1 as string)
              : "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
          },
          addressLine2: {
            value: patientData?.BillingAddress
              ? (patientData?.BillingAddress?.AddressLine2 as string)
              : "",
            error: false,
            errorMessage: "",
          },
          zipcode: {
            value: patientData?.BillingAddress
              ? (patientData?.BillingAddress?.ZipCode as string)
              : "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_ZIPCODE,
          },
          city: {
            value: patientData?.BillingAddress
              ? patientData?.BillingAddress?.City
              : "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_CITY,
          },
          state: {
            value: patientData?.BillingAddress
              ? patientData?.BillingAddress?.State
              : "",
            error: false,
            errorMessage: "",
          },
          county: {
            value: patientData?.BillingAddress
              ? patientData?.BillingAddress?.County
              : "",
            error: false,
            errorMessage: "",
          },
          country: {
            value: patientData?.BillingAddress
              ? patientData?.BillingAddress?.Country
              : "",
            error: false,
            errorMessage: "",
          },
          gender: {
            value: patientData ? patientData.GenderCode : "",
            error: false,
            errorMessage: "",
          },
          dob: {
            value: patientData ? patientData.Dob : "",
            error: false,
            errorMessage: FORM_ERROR_MESSAGES.INVALID_DOB,
          },
        });
      }
    }
  };

  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );

  const { value: makskedMobileNumber, ref: maskedMobileNumberRef } =
    useMaskInput(
      INPUT_MASK.MOBILE_NUMBER,
      addressData.mobile.value,
      (unmaskedValue) => {
        setAddressData({
          ...addressData,
          mobile: {
            ...addressData.mobile,
            value: unmaskedValue,
            error: false,
          },
        });
      }
    );

  return shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
    (shipTo === ShippingModeCode.PICKUP && !userType) ||
    (shipTo === ShippingModeCode.PICKUP && cartHasEasyReorderSubscription) ? (
    <div className={styles.addressFormContainer}>
      <Box className={styles.form}>
        <h3 className={styles.headingLabel}>
          {shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
            ? "Shipping Address"
            : shipTo === ShippingModeCode.PICKUP &&
              cartHasEasyReorderSubscription
            ? "Shipping Address for Reorder & Save"
            : !userType && "Patient Details"}
        </h3>
        <div className={styles.formFields}>
          <TextField
            type="text"
            className={styles.textInput}
            name="firstName"
            placeholder="First Name"
            value={addressData?.firstName.value}
            disabled={userType ? true : false}
            error={addressData.firstName.error}
            helperText={
              addressData.firstName.error && addressData.firstName.errorMessage
            }
            onChange={handleShippingDetailsChange}
            InputProps={{
              classes: {
                root: `${userType ? styles.disabled : styles.textInput}`,
              },
            }}
          />
          <TextField
            type="text"
            className={styles.textInput}
            name="lastName"
            placeholder="Last Name"
            value={addressData?.lastName?.value}
            error={addressData.lastName.error}
            helperText={
              addressData.lastName.error && addressData.lastName.errorMessage
            }
            onChange={handleShippingDetailsChange}
            disabled={userType ? true : false}
            InputProps={{
              classes: {
                root: `${userType ? styles.disabled : styles.textInput}`,
              },
            }}
          />
          <TextField
            type="text"
            className={styles.textInput}
            name="mobile"
            placeholder="Mobile Number"
            value={formattedMobileNumber}
            onChange={handleShippingDetailsChange}
            error={addressData.mobile.error}
            helperText={
              addressData.mobile.error && addressData.mobile.errorMessage
            }
            InputProps={{
              classes: {
                root: `${userType ? styles.disabled : styles.textInput}`,
              },
            }}
            inputProps={{
              "data-testid": "content-input",
              maxLength: 14,
              pattern: "[0-9]*",
              inputMode: "numeric",
            }}
            disabled={userType ? true : false}
          />
          {!userType && (
            <>
              <Box>
                <RadioGroup
                  row
                  aria-labelledby="demo-radio-buttons-group-label"
                  defaultValue="female"
                  name="gender"
                  data-testid="gender"
                  className={styles.genderInput}
                  onChange={handleShippingDetailsChange}
                  value={addressData.gender.value}
                >
                  <FormControlLabel
                    value="m"
                    control={<Radio />}
                    label="Male"
                  />
                  <FormControlLabel
                    value="f"
                    control={<Radio />}
                    label="Female"
                  />
                </RadioGroup>
                <FormHelperText className={styles.genderErrorText}>
                  {addressData.gender.error && addressData.gender.errorMessage}
                </FormHelperText>
              </Box>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  readOnly={false}
                  className={`${styles.textInput} ${styles.dobPicker}`}
                  value={dayjs(addressData.dob.value)}
                  minDate={dayjs(dobMinDate)}
                  maxDate={dayjs()}
                  onChange={(newValue) =>
                    setAddressData({
                      ...addressData,
                      dob: {
                        ...addressData.dob,
                        value: dayjs(newValue).format(DATE_FORMAT),
                        error: false,
                      },
                    })
                  }
                  slotProps={{
                    textField: {
                      error: addressData.dob.error,
                      helperText:
                        addressData.dob.error && addressData.dob.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </>
          )}
          <TextField
            type="email"
            className={styles.textInput}
            name="email"
            placeholder="Email"
            onChange={handleShippingDetailsChange}
            error={addressData.email.error}
            helperText={
              addressData.email.error && addressData.email.errorMessage
            }
            InputProps={{
              classes: {
                root: `${userType ? styles.disabled : ""}`,
              },
            }}
            value={addressData.email.value}
            disabled={userType ? true : false}
          />
          {(shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
            (shipTo === ShippingModeCode.PICKUP &&
              cartHasEasyReorderSubscription)) && (
            <>
              <TextField
                type="text"
                name="addressLine1"
                placeholder="Address Line 1"
                error={addressData.addressLine1.error}
                helperText={
                  addressData.addressLine1.error &&
                  addressData.addressLine1.errorMessage
                }
                className={styles.textInput}
                value={addressData?.addressLine1?.value}
                onChange={handleShippingDetailsChange}
              />
              <TextField
                type="text"
                className={styles.textInput}
                name="addressLine2"
                placeholder="Address Line 2"
                value={addressData?.addressLine2?.value}
                onChange={handleShippingDetailsChange}
              />
            </>
          )}
          <TextField
            className={styles.textInput}
            name="zipcode"
            placeholder="Zip Code"
            error={addressData.zipcode.error}
            helperText={
              addressData.zipcode.error && addressData.zipcode.errorMessage
            }
            value={addressData?.zipcode?.value}
            onChange={shippingZipCodeChange}
            inputProps={{
              pattern: "[0-9]*",
              maxLength: 9,
            }}
          />
          {addressData?.zipcode.value &&
            (shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
              (shipTo === ShippingModeCode.PICKUP &&
                cartHasEasyReorderSubscription)) && (
              <>
                {shippingCityList.length > 1 ? (
                  <FormControl
                    fullWidth
                    className={styles.selectCity}
                    error={addressData.city.error}
                  >
                    <Select
                      fullWidth
                      name="city"
                      placeholder={"City"}
                      displayEmpty
                      data-testid="city-shipping-select"
                      value={addressData.city.value}
                      onChange={handleShippingCityChange}
                      renderValue={(selected) => {
                        if (selected.length === 0) {
                          return <p>Select City</p>;
                        } else {
                          return selected;
                        }
                      }}
                    >
                      {shippingCityList.map((city, index) => (
                        <MenuItem value={city} key={city + index}>
                          {city}
                        </MenuItem>
                      ))}
                    </Select>
                    <FormHelperText>
                      {addressData.city.error && addressData.city.errorMessage}
                    </FormHelperText>
                  </FormControl>
                ) : (
                  <TextField
                    fullWidth
                    disabled={true}
                    placeholder={"City"}
                    InputProps={{
                      classes: {
                        root: `${styles.disabled}`,
                      },
                    }}
                    className={styles.textInput}
                    error={addressData.city.error}
                    helperText={
                      addressData.city.error && addressData.city.errorMessage
                    }
                    value={addressData?.city?.value}
                    onChange={handleShippingDetailsChange}
                  />
                )}
                <TextField
                  type="text"
                  disabled={true}
                  InputProps={{
                    classes: {
                      root: `${styles.disabled}`,
                    },
                  }}
                  className={styles.textInput}
                  name="state"
                  placeholder="State"
                  error={addressData.state.error}
                  helperText={
                    addressData.state.error && addressData.state.errorMessage
                  }
                  value={addressData?.state?.value}
                  onChange={handleShippingDetailsChange}
                />
                <TextField
                  type="text"
                  disabled={true}
                  InputProps={{
                    classes: {
                      root: `${styles.disabled}`,
                    },
                  }}
                  className={styles.textInput}
                  name="county"
                  placeholder="County"
                  error={addressData.county.error}
                  helperText={
                    addressData.county.error && addressData.county.errorMessage
                  }
                  value={addressData?.county?.value}
                  onChange={handleShippingDetailsChange}
                />
                <TextField
                  type="text"
                  disabled={true}
                  InputProps={{
                    classes: {
                      root: `${styles.disabled}`,
                    },
                  }}
                  className={styles.textInput}
                  name="country"
                  placeholder="Country"
                  error={addressData.country.error}
                  helperText={
                    addressData.country.error &&
                    addressData.country.errorMessage
                  }
                  value={addressData?.country?.value}
                  onChange={handleShippingDetailsChange}
                />{" "}
              </>
            )}
        </div>

        {(shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
          (shipTo === ShippingModeCode.PICKUP &&
            cartHasEasyReorderSubscription)) && (
          <>
            <div className={styles.checkboxContainer}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isSameBillingAddress}
                    id="billingCheck"
                    name="billingCheck"
                    onChange={(e) => handleCheck(e)}
                    color="default"
                    data-testid="checkbox"
                  />
                }
                label="Billing address same as Shipping"
              />
            </div>
            {!isSameBillingAddress && (
              <>
                <br />
                <h3 className={styles.headingLabel}>Billing Address</h3>
                <div
                  className={styles.formFields}
                  data-testid="billing-address-container"
                >
                  <TextField
                    type="text"
                    name="addressLine1"
                    placeholder="Address Line1"
                    className={styles.textInput}
                    error={billingAddressData.addressLine1.error}
                    helperText={
                      billingAddressData.addressLine1.error &&
                      billingAddressData.addressLine1.errorMessage
                    }
                    value={billingAddressData?.addressLine1?.value}
                    onChange={handleBillingChange}
                  />
                  <TextField
                    type="text"
                    name="addressLine2"
                    placeholder="Address Line2"
                    className={styles.textInput}
                    value={billingAddressData?.addressLine2?.value}
                    onChange={handleBillingChange}
                  />
                  <TextField
                    name="zipcode"
                    placeholder="Zip Code"
                    className={styles.textInput}
                    error={billingAddressData.zipcode.error}
                    helperText={
                      billingAddressData.zipcode.error &&
                      billingAddressData.zipcode.errorMessage
                    }
                    value={billingAddressData?.zipcode?.value}
                    onChange={billingZipCodeChange}
                  />
                  {billingAddressData?.zipcode.value && (
                    <>
                      {billingCityList.length > 1 ? (
                        <FormControl
                          fullWidth
                          className={styles.selectCity}
                          error={billingAddressData.city.error}
                        >
                          <Select
                            fullWidth
                            data-testid="city-billing-select"
                            name="city"
                            displayEmpty
                            value={addressData.city.value}
                            onChange={handleBillingCityChange}
                            renderValue={(selected) => {
                              if (selected.length === 0) {
                                return <p>Select City</p>;
                              } else {
                                return selected;
                              }
                            }}
                          >
                            {billingCityList.map((city, index) => (
                              <MenuItem value={city} key={city + index}>
                                {city}
                              </MenuItem>
                            ))}
                          </Select>
                          <FormHelperText>
                            {billingAddressData.city.error &&
                              billingAddressData.city.errorMessage}
                          </FormHelperText>
                        </FormControl>
                      ) : (
                        <TextField
                          fullWidth
                          placeholder={"City"}
                          disabled={true}
                          InputProps={{
                            classes: {
                              root: `${styles.disabled}`,
                            },
                          }}
                          className={styles.textInput}
                          error={billingAddressData.city.error}
                          helperText={
                            billingAddressData.city.error &&
                            billingAddressData.city.errorMessage
                          }
                          value={billingAddressData.city.value}
                          onChange={handleBillingChange}
                        />
                      )}
                      <TextField
                        type="text"
                        disabled={true}
                        InputProps={{
                          classes: {
                            root: `${styles.disabled}`,
                          },
                        }}
                        className={styles.textInput}
                        name="state"
                        placeholder="State"
                        error={billingAddressData.state.error}
                        helperText={
                          billingAddressData.state.error &&
                          billingAddressData.state.errorMessage
                        }
                        value={billingAddressData?.state?.value}
                        onChange={handleBillingChange}
                      />
                      <TextField
                        type="text"
                        disabled={true}
                        InputProps={{
                          classes: {
                            root: `${styles.disabled}`,
                          },
                        }}
                        className={styles.textInput}
                        name="county"
                        placeholder="County"
                        error={billingAddressData.county.error}
                        helperText={
                          billingAddressData.county.error &&
                          billingAddressData.county.errorMessage
                        }
                        value={billingAddressData?.county?.value}
                        onChange={handleBillingChange}
                      />
                      <TextField
                        type="text"
                        disabled={true}
                        InputProps={{
                          classes: {
                            root: `${styles.disabled}`,
                          },
                        }}
                        className={styles.textInput}
                        name="country"
                        placeholder="Country"
                        error={billingAddressData.country.error}
                        helperText={
                          billingAddressData.country.error &&
                          billingAddressData.country.errorMessage
                        }
                        value={billingAddressData?.country?.value}
                        onChange={handleBillingChange}
                      />{" "}
                    </>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </Box>
    </div>
  ) : (
    <></>
  );
};

export default AddressForm;
