export interface EasyReorderTableRowDTO {
  Id: number;
  ProductName: string;
  RightEyeQuantity: null | number;
  LeftEyeQuantity: null | number;
  Quantity: null | number;
  ProductType: string;
  Frequency: string;
  Savings: null | number;
  Payment: string;
  NextShipDate: string;
  Status: string;
  StatusDate: string;
}

export interface ReorderAndSaveCompDTO {
  patientId: string;
  refreshControl?: boolean;
  handleRefresh?: (func: any) => void;
}

export interface EasyReorderCompDTO {
  openAutoShipSideBar: boolean;
  productTypeCode: string;
  patientId: string;
  setOpenAutoShipSideBar: React.Dispatch<React.SetStateAction<boolean>>;
  autoShipId: number;
  userType: string;
  savingsPercentage: number | null;
  getMyAccountEasyReorder?: () => Promise<void>;
}

export interface ReorderPreviousDTO {
  openSidePanel: boolean;
  setOpenSidePanel: React.Dispatch<React.SetStateAction<boolean>>;
  orderGroupId: string;
  patientId: string;
  storeId: number;
  refreshOrderHistory: () => void
}

export interface selectedReorderProductsDTO {
  orderId: string;
  productType: string;
  isSelected: boolean;
  rightEyeQuantity: number;
  leftEyeQuantity: number;
  otcQuantity: number;
  frequency: number;
  availableFrequencies?: FrequencyDTO[];
  leftEyeMasterProductId?: number | null;
  rightEyeMasterProductId?: number | null;
  otcMasterProductId?: number | null;
  leftEyeProductName: string;
  rightEyeProductName: string;
  otcProductName: string;
  leftEyeId: number ;
  rightEyeId: number;
  leftEyePrice: number;
  rightEyePrice: number;
  otcPrice: number;
  savingsPercentage: number | null;
}


export interface reorderProductOrderLineItemDTO {
  MasterProductId: number;
  ItemNumber: string;
  ProductTypeCode: string;
  IsEligibleForOrderSubscription: boolean;
  ProductName: string;
  Price: number;
  ListPrice: number;
  EyeId: number;
  EyeCode: string;
}
export interface reorderProductsDTO {
  OrderTypeCode: string;
  Id: number;
  IsEligibleForOrderSubscription: boolean;
  PrescriptionExpireDate: string;
  OrderLineItems: reorderProductOrderLineItemDTO[];
  isSelected: boolean;
  availablefrequencies: FrequencyDTO[];
}
export interface orderPayloadDTO {
  orderId: string;
  orderSubscriptionFrequency: number;
  orderSubscriptionSavingPercentage: number;
  lineItems: {
    masterProductId: number;
    eyeId: number | null;
    quantity: number;
  }[];
}
export interface reorderSubmitPayloadDTO {
  paymentMethodNonce: string;
  storeId: number;
  // "storeNumber": "ST-001", if don't have storeId for payload
  patientId: string;
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  orders: orderPayloadDTO[];
}

export interface FrequencyOptionsDTO {
  frequencyLabel: string;
  frequencyValue: number;
}

export interface QuantityDTO {
  productTypeCode: string;
  leftEyeQuantity: number | null;
  rightEyeQuantity: number | null;
  OTCQuantity: number | null;
  userType: string;
  autoShipId: number;
  getData: () => void;
}

export interface FrequencyDTO {
  MonthValue: number;
  MonthText: string;
}
interface EasyReorderProductImagesDTO {
  ImageType: string;
  ImageUrl: string;
  AlternateText: string | null;
}

export interface packSizesDTO {
  BoxQty: number;
  DaysSupply: number | null;
  SupplyText: string | null;
  MasterProductId: number;
  IsDiagnostic: boolean;
}
interface EasyReorderProductDTO {
  Id: number;
  BrandName: string;
  BrandId: number;
  MasterProductId: number;
  ProductType: string;
  ProductName: string;
  RightEyeQuantity: number | null;
  LeftEyeQuantity: number | null;
  Quantity: number | null;
  EyeType: null | string;
  SubBrand: null | string;
  SubBrandId: null | string;
  Price: number | null;
  ListPrice: number | null;
  PromotionalPrice: null | string;
  ProductImages: EasyReorderProductImagesDTO[];
  PackSizes: packSizesDTO[];
  SelectedPackSize: packSizesDTO | null;
}

export interface shippingAddressDTO {
  AddressLine1: string;
  AddressLine2: string;
  State: string;
  City: string;
  ZipCode: string;
  StateCode: string;
  CityCode: string;
  Country: string;
  County: string;
  Id: number;
}
export interface easyReorderSidePanelDataDTO {
  Id: number;
  PatientId: number;
  NextShipDate: string;
  PrescriptionExpirationDate: string;
  PaymentMethod: string;
  Frequency: string;
  StoreNumber: string;
  ProductDetails: EasyReorderProductDTO[];
  ShippingAddress: shippingAddressDTO;
  SavingsPercentage: number;
  TotalPrice: number;
  PrescriptionId: number;
}

export interface FrequencyBoxDTO {
  leftEyeMasterProductId: number | null;
  rightEyeMasterProductId: number | null;
  selectedFrequency: number;
  otcMasterProductId: number | null;
  subscriptionId: number;
  userType: string;
  isFromReorderCheckout?: boolean;
}

export interface ShippingAddressBoxDTO {
  shippingAddress: shippingAddressDTO;
  subscriptionId: number;
  userType: string;
}

export interface ProductOptionsBoxDTO {
  rightEyeSelectedOption: packSizesDTO | null;
  leftEyeSelectedOption: packSizesDTO | null;
  rightEyeOptions: packSizesDTO[];
  leftEyeOptions: packSizesDTO[];
  userType: string;
  autoShipId: number;
}

export interface PaymentBoxDTO {
  cardEndingString: string;
  userType: string;
  autoshipId: number;
}

export interface PrescriptionBoxDTO {
  prescriptionExpirationDate: string;
  selectedPrescription: number;
  patientId: string;
  userType: string;
  leftEyeSubBrandId: string | null;
  rightEyeSubBrandId: string | null;
  subscriptionId: number;
}

export interface clrxListDTO {
  IsExpired: boolean;
  Id: number;
  Date: string;
  ExpirationDate: string;
  RxType: string;
  SourceType: string;
  CanBeEdited: boolean;
  PatientPaperCaptureId: number;
  LeftSubBrandId: number;
  RightSubBrandId: number;
  LeftSubBrandName: string;
  RightSubBrandName: string;
  RightMonoPd: number;
  LeftMonoPd: number;
  IsSpectacleRx: boolean;
}

export interface CancelReorderModalProps {
  setOpenCancelReorderModal: React.Dispatch<React.SetStateAction<boolean>>;
  userType: string;
  autoShipId: number;
  setOpenAutoShipSideBar: React.Dispatch<React.SetStateAction<boolean>>;
  getMyAccountEasyReorder?: () => Promise<void>;
}

export interface CancelReorderModalDTO {
  reason: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface CancellationReasonsDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface EasyReorderRxPayloadDTO {
  SubscriptionId: number;
  PrescriptionId: number;
}

export interface EasyReorderFreqPayloadDTO {
  SubscriptionId: number;
  Frequency: number;
}

export interface EasyReorderAddressPayloadDTO {
  SubscriptionId: number;
  Address: {
    Id: number;
    AddressLine1: string;
    AddressLine2: string | null;
    State: string;
    City: string;
    ZipCode: string;
    StateCode: string;
    CityCode: string | null;
    Country: string | null;
    County: string;
  };
}
