import { ITenantMenu } from "@root/host/src/types/tenant.types";
import { Dayjs } from "dayjs";

export interface MyAccountMenuPropsDTO {
  menuItems: ITenantMenu;
  setMenuItem: Function;
  menuItem: string;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  setAccountProfileEdit: Function;
  setaddressButtonClick: Function;
  isPrimaryAccount: Boolean;
  setIsPrimaryAccount: Function;
  userHasInHousePx: boolean;
}

export interface MyAccountProfilePropsDTO {
  props: MyAccountPropsDTO;
}

export interface MyAccountPropsDTO {
  editProfile: Boolean;
  setAccountProfileEdit: Function;
  addressButtonClick: Boolean;
  addressButtonClickHandler: Function;
  setAccountMenuItem: Function;
  setName: React.Dispatch<React.SetStateAction<string>>;
  setIsPrimaryAccount: Function;
  doctorConsultation: {
    userHasInHousePxs: boolean;
    checkPrescriptionData: (
      patientId: string,
      myAcct?: boolean,
    ) => Promise<void>;
  };
}

interface FormValueDTO {
  value: string;
  error: boolean;
  errorMessage: string;
}

export type MyAccountAddressDTO = {
  addressLine1: FormValueDTO;
  addressLine2: FormValueDTO;
  zipcode: FormValueDTO;
  country: FormValueDTO;
  state: FormValueDTO;
  county: FormValueDTO;
  city: FormValueDTO;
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

export interface SaveAddressDTO {
  id: number;
  patientId: string | null;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  stateCode: string;
  countryCode: string;
  city: string;
  county: string;
  storeId: string | null | number;
}

export type MyAccountAddressPropsDTO = {
  setAccountMenuItem: Function;
  storeId: string | null;
  patientId: string | null;
  billingAddress: MyAccountProfileAddressDTO | null;
  shippingAddress: MyAccountProfileAddressDTO | null;
  setAddressButtonClick: Function;
  zipcode?: string;
};

type location = {
  name: string;
  address: string;
};

export type MyAccountAppointmentsType = {
  Id: number;
  Location: string;
  Type: string;
  action: string;
  DateAndTime: string;
  Status: string;
  IsEditable: boolean;
};

export type MyAccountPrescriptionType = {
  SourceType: string;
  Date: string;
  ExpirationDate: string;
  RxType: string;
  IsExpired: boolean;
  CanBeEdited: boolean;
  Id: number;
  PatientPaperCaptureId: number;
  IsSpectacleRx?: boolean;
};

export type CommunicationPeferencesDTO = {
  PatientId: number;
  IsAllowedToGetEmail?: boolean;
  IsAllowedToGetSmsNotifications?: boolean;
};

export type MyAccountVisitSummary = {
  Id: number;
  Date: string;
  FileName: string;
};

export type MyAccountOrderHistory = {
  Id: number;
  Quantities: number;
  OrderDate: string;
  Status: string;
  Total: number;
  CreatedOn: string;
  IsEligibleForOrderRepeat: boolean;
  IsEligibleForOrderSubscription: boolean;
};

export interface FrameClubCardTableProps {
  activityDate: string;
  totalAvailable: string;
  totalRedeemed: string;
  transferTo: string;
  transferFrom: string;
}

export interface ContactClubCardTableProps {
  activityDate: string;
  totalAvailable: string;
  totalRedeemed: string;
}

export interface ReferAFriendTableProps {
  activityDate: string;
  available: string;
  referred: string;
}

export interface EyeWearProtectionTableProps {
  activityDate: string;
  available: string;
}

export interface AddPrescriptionModalPropsTDTO {
  isVisible: boolean;
  toggle: () => void;
  myAccountAddPrescription: boolean;
}
export interface OtpPropsDTO {
  isOtpValidated: boolean;
  setIsOtpValidated: React.Dispatch<React.SetStateAction<boolean>>;
  otpPhoneModal: boolean;
  setOtpPhoneModal: React.Dispatch<React.SetStateAction<boolean>>;
}
export interface OtpDTO {
  [key: string]: {
    value: string;
    error: boolean;
  };
  otp1: {
    value: string;
    error: boolean;
  };
  otp2: {
    value: string;
    error: boolean;
  };
  otp3: {
    value: string;
    error: boolean;
  };
  otp4: {
    value: string;
    error: boolean;
  };
  otp5: {
    value: string;
    error: boolean;
  };
  otp6: {
    value: string;
    error: boolean;
  };
}

export interface OtpVerificationPropsType {
  otpVerificationModal: boolean;
  setOtpVerificationModal: React.Dispatch<React.SetStateAction<boolean>>;
  profileUpdateModal?: boolean;
  setProfileUpdateModal?: React.Dispatch<React.SetStateAction<boolean>>;
  isOtpVerified: boolean;
  setIsOtpVerified: React.Dispatch<React.SetStateAction<boolean>>;
  isPhoneNumberUpdate: boolean;
  isEmailUpdate: boolean;
  phoneNumber: string;
  email: string;
  validateOtpByEmailOrMobile: (emailOtp: OtpDTO, mobileOtp: OtpDTO) => void;
  resendOtpOnEmailOrMobile: () => void;
}

export interface UpdateProfilePropsDTO {
  profileUpdateModal: boolean;
  setProfileUpdateModal: React.Dispatch<React.SetStateAction<boolean>>;
}
export interface OtpVerficationDTO {
  props: OtpVerificationPropsType;
}

export interface UpdateProfileDTO {
  props: UpdateProfilePropsDTO;
}
export type Order = "asc" | "desc";

export interface RepeatOrderDTO {
  repeatOrderModal: boolean;
  setRepeatOrderModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleYesClick: Function;
}

// TODO : UPDATE THIS TYPE WHEN API WORKS PROPERLY FOR MY ACCOUNT ORDER HISTORY REORDER
export interface myAccountReorderDTO {
  OrderGroupId: Number;
  OrderIdcsv: string;
  PatientId: Number;
  StoreNumber: string;
}

export interface MyAccountFavoritesDTO {
  Id: Number;
  PatientId: string | null;
  ProductId: Number;
  ProductName: string;
  ProductCode: string;
  CreatedOn: string;
  ProductThumbnailImageUrl: string;
  Sku: string;
  Title: string;
  InStock: boolean;
  ModelNumber: string;
  BrandCode: string;
  BrandDescription: string;
  masterProductId: string;
}

export interface CancelAppointmentModalDTO {
  modalOpen: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cancelAppointment: Function;
}

export interface MyAccountEmptyScreenDTO {
  message: string;
  actions: boolean;
  buttonAction1?: Function;
  buttonAction2?: Function;
  button1Text?: string;
  button2Text?: string;
}

export interface MyAccountProfileAddressDTO {
  Id: number;
  AddressLine1: string;
  AddressLine2: string;
  ZipCode: string;
  State: string;
  Country: string;
  City: string;
  County: string;
}

export interface MyAccountProfileRelationshipsDTO {
  Dob: string;
  IsConsentProvided: boolean;
  StoreTimeZone: string;
  Id: number;
  Name: string;
  Relation: string;
  RelatedPatientId: number;
  PhoneNumber: {
    IsdCode: string;
    PhoneNumber: string;
  };
  AccountType: string;
  RelationshipName: string;
}

export interface OpenBackDropDTO {
  openLoader: boolean;
}

export interface MyAccountProfileDataMockDTO {
  data: {
    Error: null | string;
    Result: {
      Id: number;
      FirstName: string;
      LastName: string;
      Dob: string;
      Gender: string;
      Email: string;
      PrimaryPhoneNo: {
        IsdCode: string;
        PhoneNumber: string;
      };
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
      };
      ProfileCompletionPercentage: number;
    };
    SuccessMessage: string;
  };
}

export interface MyAccountProfileRelationshipsMockDTO {
  data: {
    Error: null;
    Result: MyAccountProfileRelationshipsDTO[];
    SuccessMessage: string;
  };
}

export interface MyAccountcommunicationPreferencesMockDTO {
  data: {
    Result: { Email: boolean; Sms: boolean }[];
  };
}

export interface MyAccountProfilePictureModalDTO {
  setImageFile?: React.Dispatch<React.SetStateAction<File | null>>;
  imageFile?: File | null;
  type?: string;
  image: string;
  closeImageCapture?: () => void;
  setProfilePictureModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedFile: File | null;
  setProfilePicture: React.Dispatch<React.SetStateAction<string | null>>;
  patientId?: string;
  setSelectedImage: React.Dispatch<React.SetStateAction<string | null>>;
}

export interface GetMyAccountAppointmentsParamsDTO {
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
}

export interface MyAccountDTO {
  menuItems: ITenantMenu;
  selectedMenuItem: string;
  doctorConsultation: {
    userHasInHousePxs: boolean;
    checkPrescriptionData: (patientId: string) => Promise<void>;
  };
  env: { [key: string]: string | undefined } | null;
}

export interface MyAccountContextDTO {
  authData: any;
  patientId: string;
  storeId: string | number;
  name: string;
  isPrimaryAccount: boolean;
  setPatientId: React.Dispatch<React.SetStateAction<string>>;
  setStoreId: React.Dispatch<React.SetStateAction<string>>;
  setAuthData: React.Dispatch<React.SetStateAction<any>>;
  setName: React.Dispatch<React.SetStateAction<string>>;
  setIsPrimaryAccount: React.Dispatch<React.SetStateAction<boolean>>;
  editProfileDetails: boolean;
}

export interface MyAccountProfileDataDTO {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  gender: string;
  email: string;
  dob: string;
  zipCode: string;
  profileCompletion?: number;
  secondaryPhoneNumber?: string;
  languageCode?: string;
  profileToolTip?: string;
}

export interface MyAccountStantonAccessStatus {
  isStantonAccess: boolean;
  stantonAccessExpirationDate: string | null;
  imageUrl: string | null;
}

export interface MyAccountProfileEditPropsDTO {
  profileData: MyAccountProfileDataDTO;
  patientId: string | null;
  storeId: string | null;
  editProfile: Boolean;
  setEditProfile: Function;
}

export interface MyAccountProfileEditPropsDTO {
  profileData: MyAccountProfileDataDTO;
  patientId: string | null;
  storeId: string | null;
}

export interface MyAccountProfileEditFormDTO {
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
  primaryPhoneIsdCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  secondaryPhoneIsdCode?: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  primaryPhoneNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  secondaryPhoneNumber?: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  gender: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  dob: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  email: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  preferredLanguage: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface updateProfileDataDTO {
  id?: number;
  firstName: string;
  lastName: string;
  dob: string | undefined;
  genderCode: string;
  email: string;
  primaryPhoneNo: {
    isdCode: string;
    phoneNumber: string;
  };
  secondaryPhoneNo?: {
    isdCode: string;
    phoneNumber: string;
  };
  preferredLanguageCode: string;
  storeId: number;
}

export interface eyeEntityDTO {
  Sphere: string;
  Cylinder: string;
  Axis: string | null;
  Add: string | null;
  PDown: string | null;
  Pout: string | null;
  MonoPd: string | null;
  BrandId: string | null;
  BaseCurve: string | null;
  Diameter: string | null;
}
export interface AddPrescriptionDTO {
  IsSpectacleRx: boolean;
  PatientId: string;
  PatientPaperCaptureId: string | null;
  CreatedAtStoreId: string;
  ExpirationDate: Dayjs | string;
  RightEyeEntity: eyeEntityDTO;
  LeftEyeEntity: eyeEntityDTO;
  Id?: string;
}

export interface servicesDTO {
  OrderNumber: string;
  EstimatedReadyDate: string;
  OrderType: string;
  OrderTypeCode: string;
  OrderTypeId: number;
  TotalTax: number;
  TotalCost: number;
  TotalRetail: number;
  TotalPayment: number;
  ImageUrl: null | string;
  InsuranceSavings: number;
  TotalLoyaltyDiscount: number;
  TotalPromotion: number;
  TotalDiscount: number;
  OrderLineItems: orderLineItemDTO[];
  Promotions: promotionDTO[];
  OrderTextTypeName: string;
  TotalSavings: number;
  TotalAfterSavings: number;
}

export interface ordersDTO {
  OrderNumber: string;
  EstimatedReadyDate: string;
  OrderType: string;
  OrderTypeCode: string;
  OrderTypeId: number;
  TotalTax: number;
  TotalCost: number;
  TotalRetail: number;
  TotalPayment: number;
  InsuranceSavings: number;
  TotalLoyaltyDiscount: number;
  TotalPromotion: number;
  TotalDiscount: number;
  ImageUrl: null | string;
  OrderLineItems: orderLineItemDTO[];
  Promotions: promotionDTO[];
  IsPofOrder: boolean;
  IsPsfOrder: boolean;
  TotalSavings: number;
  TotalAfterSavings: number;
  OrderTextTypeName: string;
}

export interface orderLineItemDTO {
  ProductVariantId: number;
  ProductVariantNumber: string;
  ProductType: string;
  ProductTypeId: number;
  ProductCode: string;
  ProductTypeCode: string;
  Eye: string;
  Quantity: number;
  ProductName: string;
  ProductBrand: string;
  Cost: number;
  ListPrice: number;
  Price: number;
  TaxRate: number;
  TaxAmount: number;
  IsFree: boolean;
  IsIncluded: boolean;
  AtSalePurchasePrice: number;
  CopayAmount: number;
  ProductDescription: string;
  SpectacleLensDetails: null | spectacleLensDetailsDTO;
  FrameDetails: null | frameDetailDTO;
  ContactLensDetails: null;
  Promotions: promotionDTO[];
  Loyalties: loyaltyDTO[];
  IsAttachedToLens: boolean;
  IsAttachedToFrame: boolean;
  IncludedWithLens: boolean;
  TotalAfterSavings: number;
}

export interface frameDetailDTO {
  FrameCategoryId: number;
  FrameTypeId: number;
  FrameGenderId: number;
  FrameMaterialId: number;
  MasterFrameShapeId: number;
  FrameCategory: string;
  FrameType: string;
  FrameGender: string;
  FrameMaterial: string;
  FrameShape: string;
  Color: string;
}

export interface promotionDTO {
  PromotionId: number;
  Description: string;
  Discount: number;
  IsFree: boolean;
}

export interface loyaltyDTO {
  Id: number;
  LoyaltyClubDetailName: string;
  LoyaltyClubDetailDescription: string;
  LoyaltyClubTypeDescription: string;
  BenefitDescription: string;
  FlatDiscount: number;
}

export interface lensAddOnDTO {
  LensAddOnId: number;
  LensAddOnName: string;
  LensAddOnCode: null;
  LensAddOnListPrice: number;
  LensAddOnSellingPrice: number;
}
export interface spectacleLensDetailsDTO {
  LensTypeId: number;
  LensSubTypeId: number;
  LensType: string;
  LensSubType: string;
  LensMaterialId: string;
  LensMaterial: string;
  LensAddOnsList: lensAddOnDTO[];
}

export interface orderAddressDTO {
  AddressLine1: string;
  AddressLine2: string;
  AddressLine3: string | null;
  ZipCode: string;
  County: string;
  City: string;
  StateCode: string;
  CountryCode: string;
  Latitude: Number | null;
  Longitude: number | null;
  Landmark: string | null;
}

export interface PaymentRecordsDTO {
  PaymentTypeId: number;
  PaymentTypeName: string;
  PaidAmount: number;
  PaymentDate: string;
  PaymentDateUtc: string;
  IsInsurancePayment: null | boolean;
  SurchargePercentage: number;
  SurchargeAmount: number;
  CloverReferenceId: null | string;
}

export interface WriteOffRecordsDTO {
  Ammount: number;
  CreatedOn: string;
}

export interface RefundRecordsDTO {
  RefundAmount: number;
  RefundDate: string;
  RefundType: string;
  CloverReferenceId: string;
}

export interface orderReceiptDTO {
  ProfessionalService: {
    Services: servicesDTO[];
    DoctorName: string;
    ProfessionalDiscounts: promotionDTO[];
  };
  Products: {
    Orders: ordersDTO[];
    ProductDiscounts: promotionDTO[];
  };
  ShippingCharges: number;
  OrderGroupId: number;
  OrderProcessedDate: string;
  PaymentType: null;
  PaymentRecords: PaymentRecordsDTO[];
  OrderStatusUrl: string;
  TotalCost: number;
  TotalRetail: number;
  TotalPatientResponsibility: number;
  TotalDiscount: number;
  TotalPromotion: number;
  TotalTax: number;
  TotalPayment: number;
  GrandTotal: number;
  TotalRefund: number;
  PaymentDate: string | null;
  TransactionNumber: number | null;
  PaymentStatus: string | null;
  StoreName: string;
  StoreMobileNumber: string;
  CustomerName: string;
  CustomerMobileNumber: string;
  BannerImageUrl: string;
  StoreAssociateName: string;
  StoreBillingAddress: orderAddressDTO;
  PatientShippingAddress: orderAddressDTO;
  TotalSavings: number;
  StoreId?: number;
  TotalWriteOff: number;
  WriteOffRecords: WriteOffRecordsDTO[];
  RefundRecords: RefundRecordsDTO[];
  PatientId: string;
  IsPaymentDue: boolean;
  BalanceDue: number;
  StoreBrandName: string;
  StoreLogoPath: string;
  StantonOpticalUrl: string;
}

export interface OrderHistoryReceiptDTO {
  data: orderReceiptDTO;
  setViewReceipt?: React.Dispatch<React.SetStateAction<boolean>>;
  showPrintButton?: boolean;
  showSnackBar?: Function;
  showPrintJobSheetButton?: boolean;
}

export interface FrameClubDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number | null;
  TotalRedeemedCount: number;
  TransferredToCount: number;
  TransferredFromCount: number;
  TransferredToPatientId: number;
  TransferredToPatientName: string;
  TransferredFromPatientId: number;
  TransferredFromPatientName: string;
  TotalExpiredCount: number;
  Expired: number;
}

export interface ContactsClubDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number | null;
  TotalRedeemedCount: number;
  TotalExpiredCount: number;
  Expired: number;
}

export interface EyeWearProtectionPlanHistoryDTO {
  Warranty: string;
  OrderNumber: string;
  ActivityDate: string;
  ExpiryDate: string;
  Status: string;
}

export interface ReferAFriendDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  ReferredPatientId: number;
  ReferredPatientName: string;
}

export interface EyeWearProtectionDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  Available: number;
}

export interface LoyaltyClubDetailsDTO {
  FrameClubDetails: FrameClubDetailsDTO;
  ContactsClubDetails: ContactsClubDetailsDTO;
  ReferAFriendDetails: ReferAFriendDetailsDTO[];
  EyeWearProtectionPlanDetails: EyeWearProtectionDetailsDTO[];
}

export interface MyAccountMenuItemBase {
  name: string;
  path: string;
  data_testid: string;
  uri: string;
}

export interface MyAccountMenuItem extends MyAccountMenuItemBase {
  subItems: MyAccountSubMenuItem[];
}

export interface MyAccountSubMenuItem extends MyAccountMenuItemBase {
  isMain: boolean;
}

export type SortOrder = "asc" | "desc";


export interface StateRegulationMsg {
  state: string[];
  message: {
    en: string;
    de: string;
  }
}