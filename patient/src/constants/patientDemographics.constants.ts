import { SelectOptions } from "../types/BaseInput.types";
import { AddressFormType } from "../types/demographics.types";

export const requiredMessage = (field: string) => {
  return `Please enter ${field}`;
};

export const GenderOptions: SelectOptions[] = [
  {
    label: "Select Gender",
    value: "select",
  },
  {
    label: "Male",
    value: "M",
  },
  {
    label: "Female",
    value: "F",
  },
];

export const MAX_ALLOWED_PHONE_NUMBERS = 2;

export const PatientAddressForm: AddressFormType = {
  addressLine1: "",
  addressLine2: "",
  city: "",
  country: "",
  county: "",
  state: "",
  zipCode: "",
};

export const DEMOGRAPHICS_ERROR_MESSAGE = {
  // Info form errors
  AGE_REQUIRED: requiredMessage("age"),
  DOB_REQUIRED: requiredMessage("date of birth"),
  FIRST_NAME_REQUIRED: requiredMessage("first name"),
  FIRST_NAME_MAX_LENGTH:
    "First name must be less than or equal to 100 character",
  INVALID_FIRST_NAME: "Please enter valid first name",
  LAST_NAME_REQUIRED: requiredMessage("last name"),
  LAST_NAME_MAX_LENGTH: "Last name must be less than or equal to 100 character",
  INVALID_LAST_NAME: "Please enter valid last name",
  EMAIL_REQUIRED: requiredMessage("email"),
  COUNTRY_CODE_REQUIRED: requiredMessage("country code"),
  MOBILE_NUMBER_REQUIRED: requiredMessage("mobile number"),
  INVALID_EMAIL: "Please enter valid email",
  INVALID_DOB: "Please enter valid date of birth",
  INVALID_MOBILE_NUMBER: "Please enter valid mobile number",
  PHONE_OTP_REQUIRED: "Please enter valid phone otp",
  EMAIL_OTP_REQUIRED: "Please enter valid email otp",

  // Address form error
  ADDRESS_LINE1_REQUIRED: requiredMessage("address line 1"),
  INVALID_ZIP_CODE: "Please enter valid zip code",
  ZIP_CODE_REQUIED: requiredMessage("zip code"),
  CITY_REQUIRED: requiredMessage("city"),
};

export const DATE_TIME_FORMAT_WITHOUT_TIMEZONE = "YYYY-MM-DDT00:00:00";
