import { UseFormRegister, FieldErrors } from "react-hook-form";

import { AlertColor } from "@mui/material";

import { SelectOptions } from "./BaseInput.types";

export type PatientType = {
  Id: number;
  FirstName: string;
  LastName: string;
  Dob: string;
  GenderCode: string;
  Email: string;
  IsEmailVerified: boolean;
  IsEmailValid: boolean;
  PrimaryPhoneNo: {
    IsdCode: string;
    PhoneNumber: string;
  };
  IsPhoneVerified: boolean;
  SecondaryPhoneNo: {
    IsdCode: string;
    PhoneNumber: string;
  };
  PreferredLanguageCode: string;
  ZipCode: string;
  ShippingAddress: {
    Id: number;
    AddressLine1: string;
    AddressLine2: string;
    ZipCode: string;
    State: string;
    Country: string;
    City: string;
    County: string;
    IsVerified: boolean;
    IsValid: boolean;
  };
  BillingAddress: {
    Id: number;
    AddressLine1: string;
    AddressLine2: string;
    ZipCode: string;
    State: string;
    Country: string;
    City: string;
    County: string;
    IsVerified: boolean;
    IsValid: boolean;
  };
};

export type PatientInformationType = {
  firstName: string;
  lastName: string;
  primaryPhoneNo: {
    isdCode: string;
    phoneNumber: string;
  };
  secondaryPhoneNo: {
    isdCode: string;
    phoneNumber: string;
  };
  age: string;
  gender: string;
  language: string;
  dob: string;
  email: string;
};

export type PatientInformationValuesType = {
  firstName?: string;
  lastName?: string;
  primaryPhoneNumber?: string;
  primaryIsdCode?: string;
  gender?: string;
  age?: number;
  language?: string;
  dob?: any;
  isEmailValid?: boolean;
  email?: string;
  secondaryPhoneNumber?: string;
  secondaryIsdCode?: string;
};

export type ShowVerificationModalType = {
  mobile: boolean;
  email: boolean;
};

export type PatientInformationProps = {
  defaultValues: PatientInformationValuesType;
  onSubmit: (values: PatientInformationValuesType) => void;
  disableLanguageSelection: boolean;
  disabledAddPhoneBtn: boolean;
  showVerificationModal: boolean;
  setShowVerificationModal: React.Dispatch<React.SetStateAction<boolean>>;
  isVerificationNeeded: {
    email: boolean;
    mobile: boolean;
  };
  setIsVerificationNeeded: React.Dispatch<
    React.SetStateAction<ShowVerificationModalType>
  >;
  patientId: number | undefined;
  setPatient: React.Dispatch<React.SetStateAction<PatientType | undefined>>;
  getPatientInformation: (
    patientId: string,
    setPatient: React.Dispatch<React.SetStateAction<PatientType | undefined>>,
    showSnckBar: (text: string, type: AlertColor) => void
  ) => void;
  updatePatient: boolean;
  maskedDob?: boolean;
};

export type PatientInformationPayloadType = {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  genderCode: string;
  email: string;
  primaryPhoneNo: {
    isdCode: string;
    phoneNumber: string;
  };
  secondaryPhoneNo: null | {
    isdCode: string;
    phoneNumber: string;
  };
  preferredLanguageCode: string;
  storeId: number;
};

export type PatientAddressValuesType = {
  shippingAddress: {
    addressLine1: string;
    addressLine2: string;
    zipCode: string;
    state: string;
    country: string;
    city: string;
    county: string;
    isVerified: boolean;
    isValid: boolean;
  };
  billingAddress: {
    addressLine1: string;
    addressLine2: string;
    zipCode: string;
    state: string;
    country: string;
    city: string;
    county: string;
    isVerified: boolean;
    isValid: boolean;
  };
};

export type ZipDetailsType = {
  CountyId: number;
  CountyName: string;
  StateId: number;
  StateName: string;
  CountryId: number;
  CountryName: string;
  AddressCityZip: {
    CitiesIdList: number[];
    CitiesNameList: string[];
    ZipIdList: number[];
  };
};

export type ZipCodeDetails = {
  billingAddress?: ZipDetailsType;
  shippingAddress?: ZipDetailsType;
};

export type PatientAddressProps = {
  defaultValues: PatientAddressValuesType;
  onSubmit: (values: PatientAddressValuesType, suffix: string) => void;
  zipCodeDetails: {
    billingAddress?: ZipDetailsType;
    shippingAddress?: ZipDetailsType;
  };
  patientId: number | undefined;
  setZipCodeDetails: React.Dispatch<React.SetStateAction<any>>;
  billShippingAddress: boolean;
  setBillShippingAddress: React.Dispatch<React.SetStateAction<boolean>>;
  updateAddress: boolean;
  maskedZip?: boolean;
};

export type AddressFormType = {
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  state: string;
  country: string;
  city: string;
  county: string;
};

export type ErrorType = {
  message: string;
  type: string;
};

export type AddressFormProps = {
  values: PatientAddressValuesType;
  errors: FieldErrors<PatientAddressValuesType>;
  register: UseFormRegister<PatientAddressValuesType>;
  suffix: "shippingAddress" | "billingAddress";
  cityList: SelectOptions[];
  control: any;
  isAddressSaved: boolean;
  isAddressValid: boolean;
  handleZipChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  billShippingAddress: boolean;
  onUpdateSameAsShipping: () => void;
  maskedZipCode?: boolean;
};

export type PatientAddressPayload = {
  id: number;
  patientId: number;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  stateCode: string;
  countryCode: string;
  city: string;
  county: string;
  storeId: number;
};

export type OtpVerificationPayload = {
  patientId: number | undefined;
  email?: string | undefined;
  emailOtp?: string;
  phoneOtp?: string | null;
  storeId: number;
  phone?: {
    isdCode: string;
    phoneNumber: string | undefined;
  } | null;
};

export type ResendOtpPayload = {
  patientId: number | undefined;
  phone?: {
    isdCode: string;
    phoneNumber: string | undefined;
  } | null;
  email?: string | undefined;
  storeId: number;
};

export type NewPhoneEmailType = {
  countryCode: string | undefined;
  phone: string | undefined;
  email: string | undefined;
};
