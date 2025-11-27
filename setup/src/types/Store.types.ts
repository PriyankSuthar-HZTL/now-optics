import { Dayjs } from "dayjs";
import React, { ReactNode } from "react";
import { TenderTypeTableMockDTO } from "./tenderType.types";
export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
export interface StoreHeaderDTO {
  id: string;
  name: string;
  isFilter: boolean;
  isSort: boolean;
  type?: string | number;
}
export interface StoreMockDTO {
  Id: number;
  CompanyType: string;
  TaxEntityType: string;
  StoreNumber: string;
  AssociatedStoreNumber: string;
  StoreType: string;
  MarketingDma: string;
  BrandName: string;
  PosDescription: string;
  WebDescription: string;
  ExamTaxEntityType: string;
  MaximumPartialRefundPercentage: string;
  StoreStatusId: number;
  StoreStatus: string;
  LabId: string;
  LabType: string;
  IsOperational: boolean;
  IntakeTemplateId?: number;
}
export interface DeviceHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
}
export interface EditDeviceHeaderDTO {
  id: string;
  name: string;
  defaultAction: boolean;
  defaultForRefund: boolean;
}
export interface DeviceMockDTO {
  Id: number;
  StoreNumber: string;
  SerialNumbers: string;
}
export interface EditDeviceMockDTO {
  Id: number;
  SerialNumber: string;
  StoreId: number;
  StoreNumber: string;
  TerminalId: string;
  action: string;
  defaultAction: boolean;
  defaultForRefund: boolean;
}
export interface AddDeviceData {
  storeId: number;
  serialNumber: string;
  terminalId: string;
}
export interface DeviceData {
  Id: number;
  StoreId: number;
  SerialNumber: string;
  StoreNumber: string;
  TerminalId: string;
  action: string;
  defaultAction: boolean;
  defaultForRefund: boolean;
}

export interface UpdateData {
  Id: number;
  StoreId: number;
  TerminalId: string;
  SerialNumber: string;
}
export interface EditDeviceData {
  Id: number;
  StoreId: number;
  SerialNumber: string;
  TerminalId: string;
  IsDefaultForRefund: boolean;
  IsDefault: boolean;
  IsActive: boolean;
  CreatedBy: number;
  CreatedOn: string;
  ModifiedBy: number;
  Store: string;
  TerminalPaymentRequestCareCreditResponses: string[];
  TerminalPaymentRequestCompleteResponses: string[];
  TerminalPaymentRequestDocumentMappingResponses: string[];
  TerminalRefundRequestCardResponses: [];
  TerminalRefundRequestCareCreditResponses: [];
  TerminalRefundRequests: [];
}

export type AddDeviceFormDTO = {
  serialNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  terminalId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
};
export interface AddNewStoreFormDTO {
  storeNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  npiNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  posDescription: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  webDescription: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  tier: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeOpeningDateTime: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  locationPageUrl: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  locationPageName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeClosingDateTime: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  companyCategoryId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  brandId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  marketingDmaId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  taxEntityId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeStatusId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  examTaxEntityId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  associatedStoreId: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  storeTypeId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeDistrictId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  scannedFolder: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  collectorUserId: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  numberOfStoreExamRooms: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeIpAddressMappings: StoreIpAddress[];
  storeLanguageMappings: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  isBuyOnlinePickupOrderEnabled: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isProximityStoreSupport: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  storeOrderTypeMappings: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  storeProximityStoreMappingStores: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  isTerminalIntegrated: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isSurchargeApplicable: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  cloverMerchantId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  careCreditMerchantId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  teleCheckMerchantId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  replenishmentCustomerNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isVomeasurementCamEnabled: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isVomeasurementApprovalEnabled: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isVodispenseCamEnabled: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isVodispenseApprovalEnabled: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  excludeStoreAndBrandPageMappings: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  primaryAddress: AddNewStoreAddressFormDTO;
  billingAddress: AddNewStoreBillingAddressFormDTO;
  storePhoneMappings: AddNewStorePhoneNumberFormDTO[];
  lab: AddNewStoreLabFormDTO;
  storePaymentTypeMappings: AddStorePaymentTypeMapping[];
}
export interface StoreIpAddress {
  Id: number | null;
  IpAddress: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}
export interface AddStorePaymentTypeMapping {
  PaymentTypeId: string;
  BankAccount: string;
  MainAccount: string;
}
export interface AddNewStoreLabFormDTO {
  labTypeId: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  innovationUrl: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  rxifolder: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isServicingLab: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isOperational: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  serviceLabMappingLabs: number[];
}
export interface AddNewStoreFormSelectOption {
  value: string;
  label: string;
}
export interface AddNewStoreFormSelectOptionData {
  STORE_TIER: AddNewStoreFormSelectOption[];
  COMPANY_TYPE: AddNewStoreFormSelectOption[];
  STORE_BRAND: AddNewStoreFormSelectOption[];
  MARKETING_DMA: AddNewStoreFormSelectOption[];
  TAX_ENTITY: AddNewStoreFormSelectOption[];
  STORE_STATUS: AddNewStoreFormSelectOption[];
  EXAM_TAX_ENTITY: AddNewStoreFormSelectOption[];
  ASSOCIATED_STORE: AddNewStoreFormSelectOption[];
  STORE_TYPE: AddNewStoreFormSelectOption[];
  STORE_DISTRICT: AddNewStoreFormSelectOption[];
}
export interface CustomDateInputDTO {
  label?: string;
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  labelStyle?: string;
  outerStyle?: string;
  typeOfPicker?: string;
  [x: string]: any;
}
export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  error?: string;
}
export interface MultiSelectProps {
  label: string;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
}
export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}
export interface AddStoreMappingSelectOptionDTO {
  value: string;
  label: string;
}
export interface TenderTypeHeaderDTO {
  id: string;
  name: string;
  isFilter: boolean;
}
export interface AddNewStoreAddressFormDTO {
  latitude: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  longitude: {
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
  landmark: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  zipCode: {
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
  country: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}
export interface AddNewStoreBillingAddressFormDTO {
  latitude: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  longitude: {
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
  zipCode: {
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
  country: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}
export interface AddNewStorePhoneNumberFormDTO {
  Id?: number | null;
  PhoneTypeId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  IsdCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  PhoneNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  StoreId: number;
}
export interface CountryCodeSelectOption {
  IsdCode: string;
  Id: number;
  Code: string;
  Description: string;
}
export interface InputType {
  value: string;
  error: boolean;
  errorMessage: string;
}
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
export interface StoreData {
  storeNumber: string;
  npiNumber: string;
  posDescription: string;
  webDescription: string;
  tier: string;
  storeOpeningDateTime: Dayjs | string | null;
  locationPageUrl: string;
  storeClosingDateTime: Dayjs | string | null;
  companyCategoryId: string;
  brandId: string;
  marketingDmaId: string;
  taxEntityId: string;
  storeStatusId: string;
  examTaxEntityId: string;
  associatedStoreId: number | null;
  storeTypeId: string;
  storeDistrictId: string;
  scannedFolder: string;
  collectorUserId: number | null;
  numberOfStoreExamRooms: number | null;
  storeIpAddressMappings: string[];
  storeLanguageMappings: number[];
  isBuyOnlinePickupOrderEnabled: boolean;
  isProximityStoreSupport: boolean;
  storeOrderTypeMappings: number[];
  storeProximityStoreMappingStores: number[];
  isTerminalIntegrated: boolean;
  isSurchargeApplicable: boolean;
  cloverMerchantId: string;
  careCreditMerchantId: string;
  teleCheckMerchantId: string;
  replenishmentCustomerNumber: string;
  isVomeasurementCamEnabled: boolean;
  isVomeasurementApprovalEnabled: boolean;
  isVodispenseCamEnabled: boolean;
  isVodispenseApprovalEnabled: boolean;
  excludeStoreAndBrandPageMappings: number[];
  primaryAddress: {
    latitude: string;
    longitude: string;
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    zipCode: string;
    city: string;
    state: string;
    country: string;
  };
  billingAddress: {
    latitude: string;
    longitude: string;
    addressLine1: string;
    addressLine2: string;
    zipCode: string;
    city: string;
    state: string;
    country: string;
  };
  storePhoneMappings: {
    phoneTypeId: string;
    isdCode: string;
    phoneNumber: string;
  }[];
  lab: {
    labTypeId: string | null;
    innovationUrl: string;
    rxifolder: string;
    isServiceLab: boolean;
    isOperational: boolean;
    serviceLabMappingLabs: number[];
  };
  storePaymentTypeMappings: {
    PaymentTypeId: string;
    BankAccount: string;
    MainAccount: string;
  }[];
  StoreAttribute: {
    TierId: string;
    RegionId: string;
    CompanyId: string;
    CompanyNameId: string;
    VintageId: string;
    SquareFtId: string;
    RealEstateProfileId: string;
    PopulationId: string;
    BrandTransitionTypeId: string;
    OriginalBrandId: string;
    ODStatusId: string;
    OwnedOrLeasedId: string;
    LeaseExecutionDate: string | Dayjs | null;
    LeaseExpirationDate: string | Dayjs | null;
    LandlordTypeId: string;
    ConstructionTypeId: string;
    BrandTransitionDate: string | Dayjs | null;
    LabConversionDate: string | Dayjs | null;
    SignageFinalDate: string | Dayjs | null;
    DateOwnershipTransferred: string | Dayjs | null;
    LabTypeId: string;
  };
}
export interface LabTypeTableMockDTO {
  Id: number | null;
  Description: string;
  LabType: string;
  Code?: string;
  IsStoreMappingEnabled?: boolean | null;
}

export type CentralStoreData = {
  tenderTypes: TenderTypeTableMockDTO[];
  servicingLabs: LabTypeTableMockDTO[];
  labType: LabTypeTableMockDTO;
};
export interface EmptyScreenDTO {
  message: string;
  actions: boolean;
}
export interface BrandMockDTO {
  Id: number;
  Code: number;
  Description: string;
  LogoPath: string;
  EmailId: string;
  EmailUsername: string;
}
export interface PatientNotes {
  Notes: string[];
  Age: string[];
  DoubleBookingNotes: string[];
  Colors: string[];
  Five9BackgroundColor: string;
}

export interface PhoneDataDetails {
  Id: number;
  IsdCode: string;
  PhoneNumber: string;
  PhoneTypeId: number;
  StoreId: number;
}

export interface StoreNotes {
  Notes: string[];
  Age: string[];
  DoubleBookingNotes: string[];
}

export enum AutoLogoutType {
  "SINGLE_STORE" = 0,
  "ALL_STORE" = 1,
}

export interface ValidationRules {
  [key: string]: {
    required?: {
      value: boolean;
      message: string;
    };
    maxLength?: {
      value: number;
      message: string;
    };
    pattern?: {
      value: RegExp;
      message: string;
    };
    validate?: {
      [key: string]: (value: any) => boolean | string; // Adjust as needed
    };
  };
}