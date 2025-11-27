import { CartData, CartOrder } from "./Cart.types";
import { Dispatch, SetStateAction } from "react";

export interface checkoutAddressFormProps {
  userType?: string;
  shipTo: string;
  addressData: billShippingAddressFormData;
  setAddressData: Dispatch<SetStateAction<billShippingAddressFormData>>;
  billingAddressData: billShippingAddressFormData;
  setBillingAddressData: Dispatch<SetStateAction<billShippingAddressFormData>>;
  isSameBillingAddress: boolean;
  setIsSameBillingAddress: Dispatch<SetStateAction<boolean>>;
  setHasFormError: Dispatch<SetStateAction<boolean>>;
  patientId: number;
  cartHasEasyReorderSubscription?: boolean;
}
export interface addressFormData {
  [key: string]: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface itemsListProps {
  cartOrders: CartOrder[] | null;
  userType?: any;
}

export interface paymentMethodProps {
  userType?: string;
  creditInput: PatientCreditType;
  setCreditInput: Dispatch<SetStateAction<PatientCreditType>>;
  eyeExamCredit: PatientCreditType;
  setEyeExamCredit: Dispatch<SetStateAction<PatientCreditType>>;
  cartData?: CartData;
  setTaxExemptValue: React.Dispatch<React.SetStateAction<boolean>>;
  taxExemptValue: boolean;
  setCartData: React.Dispatch<React.SetStateAction<CartData | null>>;
  terminalStatus: boolean;
  instance: any;
  setInstance: (instance: any) => void;
  clientToken: string | null;
  setIsLoading: (value: boolean) => void;
  refetchCartData: () => void;
  isAgentView?: boolean;
  qrCodeUrl?: string;
  disablePaymentMethod?: boolean;
  cartHasEasyReorderSubscription?: boolean;
}

export interface patientPaymentMethodProps {
  patientPaymentMethod: string;
  setPatientPaymentMethod: Dispatch<SetStateAction<string>>;
}

export interface orderSummaryProps {
  userType?: string;
  handlePayment: (associateClickOnProcess: boolean) => void;
  cartData?: CartData | null;
  storeClosingStatus: boolean | null;
  setStoreClosingAPiCall: React.Dispatch<React.SetStateAction<boolean>>;
  storeClosingAPiCall: boolean;
  enableRetryPayment: boolean;
  seconds: number;
  getCartPaymentStatus: () => Promise<void>;
  terminalStatus: boolean;
  isConcentChecked?: boolean;
  setIsConcentChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  isAgentView?: boolean;
  qrCodeUrl?: string;
}

export interface overrideTerminalData {
  paymentType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  amount: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
}

export interface overrideTerminalDataProps {
  paymentType: string;
  amount: string;
  remark: string;
  id: string;
  paymentTypeId: number;
}

export interface cardDetailsType {
  number: string;
  expirationMonth: string;
  expirationYear: string;
  cvv: string;
}

export interface IpifyResponse {
  ip: string;
}

export interface AssociateSubmitOrderPayload {
  CartId: string;
  IsUserClickedOnProcess: boolean;
  IsPreSale: boolean;
  PatientCreditAmount: number;
  EyeExamCreditAmount: number;
  ShippingAddress: userAddressType | null;
  BillingAddress: userAddressType | null;
  IsBillingAddressSameAsShippingAddress: boolean | null;
  ShippingModeCode: string;
  StoreId: number;
  IsSmsInvoice?: boolean;
  EventId?: string | null;
}

interface userAddressType {
  AddressLine1: string;
  AddressLine2: string;
  Zipcode: string;
  City: string;
  State: string;
  County: string;
  Country: string;
}

export type PatientDetailsType = {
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

export interface ZipCodeDetailsDTO {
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
}

export interface billShippingAddressFormData {
  firstName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  lastName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  email: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  mobile: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  addressLine1: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  addressLine2: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  zipcode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };

  city: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  state: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  county: {
    value: string;
    error: boolean;
    errorMessage: string;
  };

  country: {
    value: string;
    error: boolean;
    errorMessage: string;
  };

  gender: {
    value: string;
    error: boolean;
    errorMessage: string;
  };

  dob: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface PatientCreditType {
  value: string;
  error: boolean;
  errorMessage: string;
}

export interface toggleTaxExemptionPayloadType {
  cartId: number;
  isTaxExempt: boolean;
}

export interface addOverrideTerminalPayloadType {
  CartId: number;
  IsOverrideTerminalEnabled: boolean;
  OverridePayment?: {
    PaymentTypeId: number;
    Amount: number;
    Remark: string;
  };
}

export interface OverrideTerminalProps {
  overrideTerminalValue: boolean;
  cartId: string;
  setCartData: React.Dispatch<React.SetStateAction<CartData | null>>;
  cartData?: CartData;
  isOverrideClicked: boolean;
  disablePaymentMethod?: boolean;
  cartHasEasyReorderSubscription?: boolean;
}

export interface GetStorePricesPayloadType {
  StoreId: number;
  ProductGroupCodes?: string[];
  ItemNumbers?: string[];
}

export interface GetStorePricesResponse {
  MasterProductId: number;
  ItemNumber: string;
  ProductVariantId: number | null;
  VariantNumber: number | null;
  ProductType: string;
  ProductGroupCode: string;
  ListPrice: number;
  Price: number;
}

export interface SaveShippingModePayloadType {
  cartId: number;
  ShippingModeCode: string;
  StoreId?: number;
  IsAgentView?: boolean;
}

export interface submitGuestResponseDTO {
  data: {
    Error: any;
    Result: {
      Id: number;
      PatientId: number;
      FirstName: string;
      Dob: string;
    };
    SuccessMessage: string | null;
  };
}

export interface createPatientWhileCheckoutPayloadDTO {
  firstName: string;
  lastName: string;
  mobilenumber: string;
  gender: string;
  dateOfBirth: string;
  email: string;
  isdCode: string;
  zipCode: string;
  Otp: string;
  CreatedAtStoreId: string;
}
