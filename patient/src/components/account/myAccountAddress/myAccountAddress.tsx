import React, { useEffect } from "react";
import style from "./myAccountAddress.module.scss";
import {
  Box,
  Button,
  Paper,
  Typography,
  FormControlLabel,
  Checkbox,
  TextField,
  AlertColor,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import {
  MyAccountAddressDTO,
  MyAccountAddressPropsDTO,
  ZipCodeDetailsDTO,
} from "@/types/MyAccount.types";
import {
  COUNTRY_LIST,
  SNACKBAR_COLOR_TYPE,
  STATE_LIST,
  isZipcodeValidRegex,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { saveUpdateMyAccountAddress } from "@/service/myAccountProfile.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { getAddressByZipCode } from "@/service/demographics.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  getDefaultStoreIdFromLocalStorage,
  normalizeWhitespace,
} from "@root/host/src/utils/common.utils";
const MyAccountAddressForm = (props: MyAccountAddressPropsDTO) => {
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [sameAsShipping, setSameAsShipping] = React.useState<boolean>(false);
  const [billingZipCodeDetails, setBillingZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [shippingZipCodeDetails, setShippingZipCodeDetails] =
    React.useState<ZipCodeDetailsDTO | null>(null);
  const [shippingCityList, setShippingCityList] = React.useState<string[]>([]);
  const [billingCityList, setBillingCityList] = React.useState<string[]>([]);
  const [isUpdateDisabled, setIsUpdateDisabled] =
    React.useState<boolean>(false);
  const [billingFormValues, setBillingFormValues] = React.useState({
    addressLine1: {
      value: props.billingAddress ? props.billingAddress.AddressLine1 : "",
      error: false,
      errorMessage: "Address Line 1 is required",
    },
    addressLine2: {
      value: props.billingAddress ? props.billingAddress.AddressLine2 : "",
      error: false,
      errorMessage: "",
    },
    city: {
      value: props.billingAddress ? props.billingAddress.City : "",
      error: false,
      errorMessage: "",
    },
    state: {
      value: props.billingAddress ? props.billingAddress.State : "",
      error: false,
      errorMessage: "",
    },
    zipcode: {
      value: props.billingAddress ? props.billingAddress.ZipCode : "",
      error: false,
      errorMessage: "Zip Code is required",
    },
    country: {
      value: props.billingAddress ? props.billingAddress.Country : "",
      error: false,
      errorMessage: "",
    },
    county: {
      value: props.billingAddress ? props.billingAddress.County : "",
      error: false,
      errorMessage: "",
    },
  });
  const [shippingFormValues, setShippingFormValues] = React.useState({
    addressLine1: {
      value: props.shippingAddress ? props.shippingAddress.AddressLine1 : "",
      error: false,
      errorMessage: "Address Line 1 is required",
    },
    addressLine2: {
      value: props.shippingAddress ? props.shippingAddress.AddressLine2 : "",
      error: false,
      errorMessage: "",
    },
    city: {
      value: props.shippingAddress ? props.shippingAddress.City : "",
      error: false,
      errorMessage: "",
    },
    state: {
      value: props.shippingAddress ? props.shippingAddress.State : "",
      error: false,
      errorMessage: "",
    },
    zipcode: {
      value:
        !props.shippingAddress && !props.billingAddress
          ? (props.zipcode as string)
          : props.shippingAddress
          ? props.shippingAddress.ZipCode
          : "",
      error: false,
      errorMessage: "Zipcode is required",
    },
    country: {
      value: props.shippingAddress ? props.shippingAddress.Country : "",
      error: false,
      errorMessage: "",
    },
    county: {
      value: props.shippingAddress ? props.shippingAddress.County : "",
      error: false,
      errorMessage: "",
    },
  });

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSameAsShipping(!sameAsShipping);
    if (!e.target.checked) {
      setBillingFormValues((prevValues) => ({
        ...prevValues,
        addressLine1: {
          value: "",
          error: false,
          errorMessage: "Address Line 1 is required",
        },
        addressLine2: { value: "", error: false, errorMessage: "" },
        city: { value: "", error: false, errorMessage: "" },
        state: { value: "", error: false, errorMessage: "" },
        zipcode: {
          value: "",
          error: false,
          errorMessage: "Zip code is required",
        },
        country: { value: "", error: false, errorMessage: "" },
        county: { value: "", error: false, errorMessage: "" },
      }));
      setBillingZipCodeDetails(null);
    }
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const validateFormValues = (formValues: MyAccountAddressDTO) => {
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (
        !currentValue &&
        (currentField === "addressLine1" || currentField === "zipcode")
      ) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else if (currentField === "zipcode" && currentValue !== "") {
        if (!isZipcodeValidRegex.test(currentValue as string)) {
          newFormValues.zipcode.errorMessage = ERROR_MESSAGE.INVALID_ZIPCODE;
          newFormValues.zipcode.error = true;
        }
      } else if (currentField === "city" && currentValue === "") {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    return newFormValues;
  };
  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setBillingFormValues({
      ...billingFormValues,
      [name]: {
        ...billingFormValues[name as keyof typeof billingFormValues],
        value,
        error: false,
      },
    });
  };

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setShippingFormValues({
      ...shippingFormValues,
      [name]: {
        ...shippingFormValues[name as keyof typeof shippingFormValues],
        value,
        error: false,
      },
    });
  };

  React.useEffect(() => {
    if (sameAsShipping) {
      setBillingFormValues(shippingFormValues);
      setBillingCityList(shippingCityList);
      setBillingZipCodeDetails(shippingZipCodeDetails);
    }
  }, [sameAsShipping, shippingFormValues]);

  const billingZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setBillingFormValues({
      ...billingFormValues,
      [name]: {
        ...billingFormValues[name as keyof typeof billingFormValues],
        value,
        error: false,
      },
    });

    if (isZipcodeValidRegex.test(value as string)) {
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
          setBillingFormValues((prevValues) => ({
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
    } else {
      setBillingZipCodeDetails(null);
      setBillingFormValues((prevValues) => ({
        ...prevValues,
        city: { value: "", error: false, errorMessage: "" },
        state: { value: "", error: false, errorMessage: "" },
        county: { value: "", error: false, errorMessage: "" },
        country: { value: "", error: false, errorMessage: "" },
      }));
    }
  };
  React.useEffect(() => {
    if (props.shippingAddress?.ZipCode) {
      getAddressByZipCode(props.shippingAddress?.ZipCode as string)
        .then((res: any) => {
          const result = res?.data?.Result;
          setShippingZipCodeDetails(result);
          const city = props.shippingAddress?.City as string;
          const state = result?.StateName;
          const county = result?.CountyName;
          const country = result?.CountryName;
          setShippingCityList(result?.AddressCityZip?.CitiesNameList);
          setShippingFormValues((prevValues) => ({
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
    }
  }, [props.shippingAddress]);

  React.useEffect(() => {
    if (props.zipcode && !props.shippingAddress?.ZipCode) {
      getAddressByZipCode(props.zipcode as string)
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
          setShippingFormValues((prevValues) => ({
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
    }
  }, [props.zipcode]);
  React.useEffect(() => {
    if (props.billingAddress?.ZipCode) {
      getAddressByZipCode(props.billingAddress?.ZipCode as string)
        .then((res) => {
          const result = res?.data?.Result;
          setBillingZipCodeDetails(result);
          const city = props.billingAddress?.City as string;
          const state = result?.StateName;
          const county = result?.CountyName;
          const country = result?.CountryName;
          setBillingCityList(result?.AddressCityZip?.CitiesNameList);
          setBillingFormValues((prevValues) => ({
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
    }
  }, [props.billingAddress]);

  const shippingZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setShippingFormValues({
      ...shippingFormValues,
      [name]: {
        ...shippingFormValues[name as keyof typeof shippingFormValues],
        value,
        error: false,
      },
    });
    if (isZipcodeValidRegex.test(value as string)) {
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
          setShippingFormValues((prevValues) => ({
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
    } else {
      setShippingZipCodeDetails(null);
      setShippingFormValues((prevValues) => ({
        ...prevValues,
        city: { value: "", error: false, errorMessage: "" },
        state: { value: "", error: false, errorMessage: "" },
        county: { value: "", error: false, errorMessage: "" },
        country: { value: "", error: false, errorMessage: "" },
      }));
    }
  };

  async function handleSubmit(
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) {
    event.preventDefault();
    const newShippingFormValues = validateFormValues(shippingFormValues);
    const newBillingFormValues = validateFormValues(billingFormValues);
    setShippingFormValues(newShippingFormValues);
    setBillingFormValues(newBillingFormValues);
    if (
      !newShippingFormValues.addressLine1.error &&
      !newShippingFormValues.zipcode.error &&
      !newBillingFormValues.addressLine1.error &&
      !newBillingFormValues.zipcode.error &&
      !newShippingFormValues.city.error &&
      !newBillingFormValues.city.error
    ) {
      setIsUpdateDisabled(true);
      const payload = [
        {
          id: props.billingAddress?.Id ? props.billingAddress.Id : 0,
          patientId: props.patientId,
          addressType: "billing",
          addressLine1: normalizeWhitespace(
            billingFormValues.addressLine1.value
          ),
          addressLine2: normalizeWhitespace(
            billingFormValues.addressLine2.value
          ),
          zipCode: billingFormValues.zipcode.value,
          stateCode: billingZipCodeDetails?.StateId
            ? STATE_LIST[billingZipCodeDetails.StateId]
            : "",
          countryCode: billingZipCodeDetails?.CountryId
            ? COUNTRY_LIST[billingZipCodeDetails.CountryId]
            : "",
          city: billingFormValues.city.value,
          county: billingFormValues.county.value,
          storeId: props.storeId
            ? props.storeId
            : getDefaultStoreIdFromLocalStorage().toString(),
        },
        {
          id: props.shippingAddress?.Id ? props.shippingAddress.Id : 0,
          patientId: props.patientId,
          addressType: "shipping",
          addressLine1: normalizeWhitespace(
            shippingFormValues.addressLine1.value
          ),
          addressLine2: normalizeWhitespace(
            shippingFormValues.addressLine2.value
          ),
          zipCode: shippingFormValues.zipcode.value,
          stateCode: shippingZipCodeDetails?.StateId
            ? STATE_LIST[shippingZipCodeDetails.StateId]
            : "",
          countryCode: shippingZipCodeDetails?.CountryId
            ? COUNTRY_LIST[shippingZipCodeDetails.CountryId]
            : "",
          city: shippingFormValues.city.value,
          county: shippingFormValues.county.value,
          storeId: props.storeId
            ? props.storeId
            : getDefaultStoreIdFromLocalStorage().toString(),
        },
      ];
      const token = await fetchRecaptchaToken("Save_My_Account_Address");
      saveUpdateMyAccountAddress(payload, token)
        .then((res) => {
          props.setAddressButtonClick(false);
          setIsUpdateDisabled(false);
          showSnackBar(
            res?.data?.SuccessMessage
              ? res?.data?.SuccessMessage
              : "Address updated successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          setIsUpdateDisabled(false);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }

  function handleShippingCityChange(
    event: SelectChangeEvent<string>,
    child: React.ReactNode
  ): void {
    const { name, value } = event.target as HTMLInputElement;
    setShippingFormValues({
      ...shippingFormValues,
      [name]: {
        ...shippingFormValues[name as keyof typeof shippingFormValues],
        value,
        error: false,
      },
    });
  }

  function handleBillingCityChange(
    event: SelectChangeEvent<string>,
    child: React.ReactNode
  ): void {
    const { name, value } = event.target as HTMLInputElement;
    setBillingFormValues({
      ...billingFormValues,
      [name]: {
        ...billingFormValues[name as keyof typeof billingFormValues],
        value,
        error: false,
      },
    });
  }

  return (
    <Box className={style.myAccountAddressWrapper} data-testid="address-form">
      <Paper className={style.myAccountAddressInnerWrapper}>
        <h2 className="iris_table_heading">My Address</h2>
        <Box className={style.addressContainer}>
          <Box className={style.shippingAddressWrapper}>
            <Typography className={style.shippingHeading}>
              Shipping Address
            </Typography>
            <Box className={style.inputContainer}>
              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Address Line 1 *</label>
                <TextField
                  fullWidth
                  data-testid="addressLine1"
                  name="addressLine1"
                  placeholder={"Address Line 1"}
                  InputProps={{
                    classes: {
                      root: style.input,
                      error: shippingFormValues.addressLine1.error
                        ? style.inputError
                        : "",
                    },
                  }}
                  value={shippingFormValues.addressLine1.value}
                  onChange={handleShippingChange}
                  error={!!shippingFormValues.addressLine1.error}
                  helperText={
                    shippingFormValues.addressLine1.error &&
                    shippingFormValues.addressLine1.errorMessage
                  }
                />
              </div>
              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Address Line 2</label>
                <TextField
                  fullWidth
                  data-testid="addressLine2"
                  name="addressLine2"
                  placeholder={"Address Line 2"}
                  InputProps={{
                    classes: {
                      root: style.input,
                    },
                  }}
                  value={shippingFormValues.addressLine2.value}
                  onChange={handleShippingChange}
                />
              </div>

              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Zip Code *</label>
                <TextField
                  fullWidth
                  data-testid="zipcode"
                  placeholder={"Zip Code"}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  InputProps={{
                    classes: {
                      root: style.input,
                      error: shippingFormValues.zipcode.error
                        ? style.inputError
                        : "",
                    },
                  }}
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  type="text"
                  onChange={shippingZipCodeChange}
                  name="zipcode"
                  value={shippingFormValues.zipcode.value}
                  error={!!shippingFormValues.zipcode.error}
                  helperText={
                    shippingFormValues.zipcode.error &&
                    ERROR_MESSAGE.INVALID_ZIPCODE
                  }
                />
              </div>
              {shippingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>
                    {" "}
                    City {`${shippingCityList.length > 1 ? "*" : ""}`}
                  </label>
                  {shippingCityList.length > 1 ? (
                    <Select
                      fullWidth
                      name="city"
                      placeholder={"City"}
                      displayEmpty
                      data-testid="city-shipping-select"
                      value={shippingFormValues.city.value}
                      onChange={handleShippingCityChange}
                      className={`${style.input} ${
                        shippingFormValues.city.error && style.inputError
                      } `}
                      inputProps={{
                        "data-testid": "city-shipping",
                      }}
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
                  ) : (
                    <TextField
                      fullWidth
                      disabled={true}
                      placeholder={"City"}
                      InputProps={{
                        classes: {
                          root: `${style.input} ${style.disabled}`,
                        },
                      }}
                      name="city"
                      value={shippingFormValues.city.value}
                      onChange={handleShippingChange}
                    />
                  )}
                </div>
              )}
              {shippingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>State</label>
                  <TextField
                    disabled={true}
                    fullWidth
                    placeholder={"State"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    value={shippingFormValues.state.value}
                    onChange={handleShippingChange}
                  />
                </div>
              )}
              {shippingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>County</label>
                  <TextField
                    fullWidth
                    placeholder={"County"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    disabled={true}
                    value={shippingFormValues.county.value}
                    onChange={handleShippingChange}
                  />
                </div>
              )}
              {shippingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>Country</label>
                  <TextField
                    fullWidth
                    placeholder={"Country"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    disabled={true}
                    value={shippingFormValues.country.value}
                    onChange={handleShippingChange}
                  />
                </div>
              )}
            </Box>
          </Box>
          <Box className={style.billingAddressWrapper}>
            <Typography className={style.billingHeading}>
              Billing Address
            </Typography>
            <div className={style.checkboxContainer}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={sameAsShipping}
                    id="billingCheck"
                    name="billingCheck"
                    onChange={(e) => handleCheck(e)}
                    color="default"
                    data-testid="checkbox"
                  />
                }
                label="Same as Shipping"
              />
            </div>{" "}
            <Box className={style.inputContainer}>
              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Address Line 1 *</label>
                <TextField
                  name="addressLine1"
                  data-testid="addressLine1-billing"
                  fullWidth
                  value={billingFormValues.addressLine1.value}
                  disabled={sameAsShipping}
                  onChange={handleBillingChange}
                  placeholder={"Address Line 1"}
                  InputProps={{
                    classes: {
                      root: `${style.input} ${
                        sameAsShipping ? style.disabled : ""
                      }`,
                      error: billingFormValues.addressLine1.error
                        ? style.inputError
                        : "",
                    },
                  }}
                  error={!!billingFormValues.addressLine1.error}
                  helperText={
                    billingFormValues.addressLine1.error &&
                    billingFormValues.addressLine1.errorMessage
                  }
                />
              </div>
              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Address Line 2</label>
                <TextField
                  name="addressLine2"
                  fullWidth
                  value={billingFormValues.addressLine2.value}
                  onChange={handleBillingChange}
                  disabled={sameAsShipping}
                  placeholder={"Address Line 2"}
                  InputProps={{
                    classes: {
                      root: `${style.input} ${
                        sameAsShipping ? style.disabled : ""
                      }`,
                    },
                  }}
                />
              </div>

              <div className={`${style.inputItem} `}>
                <label className={`${style.label} `}>Zip Code *</label>
                <TextField
                  name="zipcode"
                  fullWidth
                  data-testid="zipcode-billing"
                  value={billingFormValues.zipcode.value}
                  disabled={sameAsShipping}
                  onChange={billingZipCodeChange}
                  placeholder={"Zip Code"}
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  InputProps={{
                    classes: {
                      root: `${style.input} ${
                        sameAsShipping ? style.disabled : ""
                      }`,
                      error: billingFormValues.zipcode.error
                        ? style.inputError
                        : "",
                    },
                  }}
                  error={!!billingFormValues.zipcode.error}
                  helperText={
                    billingFormValues.zipcode.error &&
                    billingFormValues.zipcode.errorMessage
                  }
                />
              </div>
              {billingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>
                    City {`${billingCityList.length > 1 ? "*" : ""}`}
                  </label>
                  {billingCityList.length > 1 ? (
                    <Select
                      fullWidth
                      data-testid="city-billing-select"
                      name="city"
                      displayEmpty
                      value={billingFormValues.city.value}
                      onChange={handleBillingCityChange}
                      disabled={sameAsShipping}
                      className={`${style.input} ${
                        billingFormValues.city.error && style.inputError
                      } ${sameAsShipping && style.disabled}`}
                      inputProps={{
                        "data-testid": "city-billing",
                      }}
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
                  ) : (
                    <TextField
                      fullWidth
                      placeholder={"City"}
                      InputProps={{
                        classes: {
                          root: `${style.input} ${style.disabled}`,
                        },
                      }}
                      disabled={true}
                      value={billingFormValues.city.value}
                      onChange={handleBillingChange}
                    />
                  )}
                </div>
              )}
              {billingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>State</label>
                  <TextField
                    name="state"
                    fullWidth
                    placeholder={"State"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    onChange={handleBillingChange}
                    disabled={true}
                    value={billingFormValues.state.value}
                  />
                </div>
              )}
              {billingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>County</label>
                  <TextField
                    name="county"
                    fullWidth
                    placeholder={"County"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    disabled={true}
                    value={billingFormValues.county.value}
                  />
                </div>
              )}
              {billingZipCodeDetails && (
                <div className={`${style.inputItem} `}>
                  <label className={`${style.label} `}>Country</label>
                  <TextField
                    name="country"
                    fullWidth
                    placeholder={"Country"}
                    InputProps={{
                      classes: {
                        root: `${style.input} ${style.disabled}`,
                      },
                    }}
                    disabled={true}
                    value={billingFormValues.country.value}
                  />
                </div>
              )}
            </Box>
          </Box>
        </Box>
        <Box className={style.buttonContainer}>
          <Button
            className={`${style.submitButton} ${style.button}`}
            onClick={handleSubmit}
            disabled={isUpdateDisabled}
            data-testid="submit-button"
          >
            Submit
          </Button>
          <Button className={`${style.updateButton} ${style.button}`}>
            Update
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default MyAccountAddressForm;
