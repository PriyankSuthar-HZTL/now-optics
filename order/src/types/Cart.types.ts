import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import {
  addNewPrescriptionUserInputType,
  addedDataType,
  details,
} from "./ProductDetail.types";
import { AlertColor } from "@mui/material";

export interface recommendedItemType {
  image: string;
  name: string;
  price: string;
  id: string;
}
export interface cartPrescriptionPropsType {
  cartPrescriptionData: addNewPrescriptionUserInputType;
  show: boolean;
}

export interface cartItemType {
  type?: string;
  view360Url?: string | null;
  images: Array<{ image: Array<string> }>;
  brand?: string;
  packs?: Array<number>;
  offer?: string;
  rightAvailableBox?: number;
  leftAvailableBox?: number;
  supply?: string;
  oldPrice?: number;
  name?: string;
  price?: number;
  description?: string;
  specifications?: Array<{ name?: string; value?: string }>;
  details?: details | null;
  user?: selectPatientDataTypes | null;
  addedPrescription?: addedDataType | {};
  selectedPacks?: number;
  prescription_type?: {
    old_price?: number | null;
    price?: number | null;
    selectedCheckbox: string | null;
    selectedOption: string | null;
    selectedRadio: string | null;
  };
  lens_material?: {
    old_price?: number | null;
    price?: number | null;
    selectedCheckbox: string | null;
    selectedOption: string | null;
    selectedRadio: string | null;
  };

  lens_type?: {
    old_price?: number | null;
    price?: number | null;
    selectedCheckbox: string | null;
    selectedOption: string | null;
    selectedRadio: string | null;
  };
  prescription_price?: number;
  uv_protection?: boolean;
  scratch_resistant?: boolean;
}

export interface orderDataType {
  Id: string;
  CartId: string;
  PatientId: number | null;
  CreatedByStoreId: number;
  CreatedForStoreId: number;
  OrderCategoryId: number | null;
  RemakeReasonId: null;
  AppointmentId: null;
  IsTaxExempted: boolean;
  TotalAmount: number;
  paymentMethodNonce: string;
  Orders: cartDataType[];
}

export interface cartDataType {
  Id?: null | string;
  OrderTypeId?: number;
  ParentOrderId?: null;
  ShippingModeId?: number;
  LensTypeId?: null;
  LensSubTypeId?: null;
  RXOverrideTypeId?: null;
  PatientInsurancePlanId?: null;
  Prescription?: {
    PrescriptionId: null;
    RightSphere: null;
    LeftSphere: null;
    RightCylinder: null;
    LeftCylinder: null;
    RightAxis: null;
    LeftAxis: null;
    RightAdd: null;
    LeftAdd: null;
    RightMonoPd: null;
    LeftMonoPd: null;
    RightPin: null;
    LeftPin: null;
    RightPup: null;
    LeftPup: null;
  };
  POF?: {
    Id: null;
    ManufacturerId: null;
    ProductName: null;
    EyeSize: number;
    FrameTypeId: number;
    Bridge: number;
    VerticalLensHeight: null;
    EffectiveDiameter: number;
    FrameMaterialId: number;
    Temple: number;
    FrameMountId: number;
    FrameId: number;
    Color: null;
    POFImageFileId: null;
    IsHoldPOF: null;
  };
  LineItems: [
    {
      Id?: null;
      MasterProductId?: null | number;
      ProductVariantId?: number;
      Eye?: null;
      CopayAmount?: null;
      Quantity?: number;
    }
  ];
  CartPromotions?: number[];
  LoyaltyClubs?: number[];
}

export interface cartProductSectionPropsType {
  cartData: CartData | null;
  getCartDetails: (isContactQtyChange?: boolean) => void;
  userData: any;
  setCartData: React.Dispatch<React.SetStateAction<CartData | null>>;
  isEditClick?: boolean;
  setIsEditClick: React.Dispatch<React.SetStateAction<boolean>>;
  isAgent: boolean;
  setUserData: React.Dispatch<any>;
  showPrescriptionListAfterMergeCart: boolean;
  setShowPrescriptionListAfterMergeCart: React.Dispatch<React.SetStateAction<boolean>>;
  ids: string[];
}

//Recieved Cart data

export interface Prescription {
  PrescriptionId: number | null;
  RightSphere: number | null;
  LeftSphere: number | null;
  RightCylinder: number | null;
  LeftCylinder: number | null;
  RightAxis: number | null;
  LeftAxis: number | null;
  RightAdd: number | null;
  LeftAdd: number | null;
  RightMonoPd: number | null;
  LeftMonoPd: number | null;
  RightPin: number | null;
  LeftPin: number | null;
  RightPup: number | null;
  LeftPup: number | null;
  Id: number;
  RightBaseCurve: number | null;
  LeftBaseCurve: number | null;
  RightDiameter: number | null;
  LeftDiameter: number | null;
  ExpirationDate: string | null;
  PatientPaperCaptureId: number | null;
  IsSpectacleRx: number | null;
  LeftBrandId: number | null;
  RightBrandId: number | null;
  LeftBrandName: number | null;
  RightBrandName: number | null;
  [key: string]: number | string | null; // Index signature to allow any string key
}

export interface Pof {
  Id: number | null;
  ManufacturerId: number;
  Manufacturer: string | null;
  ProductName: string;
  EyeSize: number;
  FrameTypeId: number;
  Bridge: number;
  VerticalLensHeight: number;
  EffectiveDiameter: number;
  FrameMaterialId: number;
  Temple: number;
  FrameMountId: number;
  FrameId: number | null;
  Color: string;
  POFImageFileId: string;
  IsHoldPOF: boolean;
}

export interface LineItem {
  Brand: string;
  Id: string;
  ProductTypeId: number;
  ProductTypeCode: string;
  ProductGroupCode?: string;
  ProductType: string;
  ProductImageUrl: string | null;
  MasterProductId: number | null;
  ItemNumber: string;
  ProductVariantId: number;
  VariantNumber: string;
  ProductName: string;
  Eye: number | null | string;
  ListPrice: number;
  Price: number;
  Cost: number;
  Tax: number;
  TaxRate: number;
  IsFree: boolean;
  IsIncluded: boolean;
  CopayAmount: number | null;
  Quantity: number;
  ColorId: number | null;
  Color: string | null;
  CartPromotions: number[] | null;
  InStock: boolean;
  IsStoreStock: boolean;
  StoreStockQty: number | null;
  EcomDcStockQty: number | null;
  AllDcStockQty: number | null;
  IsDirectSupplyFromVendor: boolean;
  LoyaltyClubs: LoyaltyClubs[] | null;
  ParentOrderId?: number | string | null;
  ColorLevel: string | null;
  DisplaySequence: number | null;
  SubBrandId: number | null;
  SubBrand: string | null;
  Saving: number | null;
  TotalAfterSaving: number | null;
  Type?: string;
  Gender?: string;
  IsShowRebateText?: boolean | null;
}

export interface CartOrder {
  Id: string;
  OrderTypeId?: number;
  OrderType?: string;
  OrderTypeCode?: string;
  OriginalOrderId?: number | null;
  OriginalOrderNumber?: string | null;
  ParentOrderId?: number | null;
  ParentOrderNumber?: string | null;
  RemakeLevel?: number | null;
  ShippingModeId?: number;
  LensTypeId?: number | null;
  LensTypeDescription?: string | null;
  LensSubTypeId?: number | null;
  LensSubTypeDescription?: string | null;
  RXOverrideTypeId: number | null;
  RXOverrideType: string | null;
  TotalRetail: number;
  TotalCost: number;
  TotalDiscount: number;
  TotalPromotion: number;
  TotalTax: number;
  TotalCopay: number;
  TotalPurchasePrice: number;
  IsInsured: boolean;
  PatientInsurancePlanId: number | null;
  InsurancePlanName: string | null;
  InsuranceCarrierName: string | null;
  Prescription: Prescription;
  Pof: Pof;
  LineItems: LineItem[];
  CartPromotions: number[] | null;
  LoyaltyClubs: number[] | null;
  IsShippingOrder: boolean;
  IsEyeWearProtectionPlan: boolean;
  IsMrsExamOrder: boolean;
  SubBrandId: number | null;
  IsLensWarrantyPurchased: boolean | null;
  IsFrameWarrantyPurchased?: boolean;
  VoPatientPaperCaptureIDs?: any;
  TotalPatientResponsibilityForSubTotal?: number;
  LeftOCHt?: number;
  RightOCHt?: number;
  LeftPd?: number;
  RightPd?: number;
  LeftEyeProgressive?: number | null;
  RightEyeProgressive?: number | null;
  JobTypeMessageForStore: string | null;
  Saving: number;
  TotalAfterSaving?: number;
  IsLensWarrantyPurchasedOnParentOrder: boolean | null;
  IsEligibleForOrderSubscription: boolean;
  OrderSubscriptionFrequency: number | null;
  IsSubscriptionOrder: boolean;
}

export interface CartData {
  Id: string;
  PatientId: number;
  PatientName: string | null;
  CreatedByStoreId: number;
  CreatedForStoreId: number;
  CreatedByPatientId: number | null;
  CreatedByUserId: number;
  CreatedByName: string | null;
  CartCreatedOn: string;
  CartCreatedOnUTC: string;
  ModifiedByUserId: number | null;
  ModifiedByName: string | null;
  ModifiedDate: string | null;
  ModifiedDateUTC: string | null;
  OrderCategoryId: number;
  OrderCategory: string;
  RemakeReasonId: number | null;
  RemakeReason: string | null;
  AppointmentId: number | null;
  IsTaxExempted: boolean;
  IsWebOrder: boolean | null;
  IsExamOnlyOrder: boolean;
  PromiseDate: string;
  TotalRetail: number;
  TotalDiscount: number;
  TotalPromotion: number;
  TotalTax: number;
  TotalCopay: number;
  TotalPayment: number;
  NetSales: number;
  TotalCost: number;
  TotalShipping: number;
  TotalPurchasePrice: number;
  ContainsInsuredOrder: boolean | null;
  CartOrders: CartOrder[];
  ExamCreditAmount: number;
  PatientCreditAmount: number;
  AppliedPatientCreditAmount?: any;
  AppliedExamCreditAmount?: any;
  CartPayments: CartPayment[] | null;
  ShippingModeCode: string;
  ShippingModeId: number;
  ShippingCharge: number;
  OrderCategoryCode: string;
  TotalPatientResponsibilityForSubTotal: number;
  TotalPatientResponsibility: number;
  IsPaymentRequestSent: boolean;
  EnableRetryPayment: boolean;
  TotalLoyaltyClubBenefit: number;
  IsShipToPatientEnabled: boolean;
  IsPickupAtStoreEnabled: boolean;
  IsOverriderTerminalAllowed: boolean;
  ShowLoyaltyPopup: boolean | null;
  TotalInsuranceSaving: number;
  Show2NdPairPop: boolean | null;
  WarrantyTypeId?: number | null;
  TotalOrderSubscriptionBenefit: number;
}

export interface LoyaltyClubOptionType {
  Code: string;
  Description: string;
  FinalPrice: number;
  LoyaltyAttachType: string;
  MasterProductId: number;
  ProductVariantId: number;
  RetailPrice: number;
  VariantNumber: string;
  Disabled: boolean;
}

export interface LoyaltyClubDTO {
  FrameClubDetails: FrameClubDetailsDTO;
  ContactsClubDetails: ContactsClubDetailsDTO;
  ReferAFriendDetails: ReferAFriendDetailsDTO[];
  EyeWearProtectionPlanDetails: EyeWearProtectionPlanDetailsDTO[];
}

export interface FrameClubDetailsDTO {
  Id: number;
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  TotalRedeemedCount: number;
  TotalExpiredCount: number;
  TransferredToCount: number;
  TransferredFromCount: number;
  TransferredToPatientId: number;
  TransferredToPatientName: string;
  TransferredFromPatientId: number;
  TransferredFromPatientName: string;
  CartGuid?: string;
  Name: string;
}

export interface ContactsClubDetailsDTO {
  Id: number;
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  TotalRedeemedCount: number;
  TotalExpiredCount: number;
  CartGuid?: string;
  Name: string;
}

export interface ReferAFriendDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  ReferredPatientId: number;
  ReferredPatientName: string;
  Id?: number;
  Name: string;
  CartGuid?: string;
}

export interface EyeWearProtectionPlanDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  Available: number;
  Name: string;
}

export interface CartPayment {
  Id: string;
  PaymentTypeId: number;
  Amount: number;
  Remark: string | null;
  PaymentDate: string;
  PaymentTypeDescription: string;
  PaymentTypeCode: string;
}

export interface StoreSpecialPromotionModalProps {
  setInStoreSpecialPromotionModal: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  cartId: string;
  setCartData: React.Dispatch<React.SetStateAction<CartData | null>>;
  cartData: CartData | null;
  userType?: string;
}

export interface PromotionDataType {
  Id: number;
  Code: string;
  Description: string;
  IsPromotionApplied?: boolean;
  DisclaimerMessage?: string;
  IsEmployeePayrollIdRequired: boolean;
  IsEmployeePromotion: boolean;
  IsManagerCredentialRequired: boolean;
  PromotionUniqueCodeUsed: string | null;
  RequiredPaperCapture: boolean;
  RequiredPaperCaptureCategoryId: number | null;
  IsReferrerPatientTelephoneRequired: false;
  IsEnabledForManagerDiscount: boolean;
}

export interface AppliedPromotionDataType {
  Id: number;
  Code: string;
  PromotionUniqueCodeUsed: string | null;
}

export interface addPromoCodeModalPropsType {
  isVisible: boolean;
  toggle: () => void;
  handlePromocodeApplication?: (code: string) => void;
  cartId?: string;
  setCartData?: React.Dispatch<React.SetStateAction<CartData | null>>;
  cartData?: CartData | null;
  userType?: string;
  handleDisplaySnackbar: (message: string, type: AlertColor) => void;
}

export interface EyewearStorePriceDataType {
  MasterProductId: number;
  ItemNumber: string;
  ProductVariantId: number | null;
  VariantNumber: number | null;
  ProductType: string;
  ProductGroupCode: string;
  ListPrice: number;
  Price: number;
}

export interface updateIsRecurringPayloadType {
  IsRecurring: boolean;
}

export interface UnbxdAddToCartDTO {
  pid: string;
  qty: string;
  variantId: string;
  url: string;
  visitType: string;
  requestId: string;
  uid: string;
  t: string;
}

export interface RemovePromotionPayloadType {
  CartId: number;
  Code: string;
  PromotionUniqueCode: string;
}

export interface ManagerCredentialModalProps {
  isVisible: boolean;
  toggle: () => void;
  managerPayrollId: string;
  setManagerPayrollId: React.Dispatch<React.SetStateAction<string>>;
  codeApplied: string;
  addPromotionInCart: (code: string) => void;
}

export interface LoyaltyClubs {
  PatientLoyaltyClubId: number | null;
  PatientLoyaltyClubDetailRedemptionRuleId: number | null;
  LoyaltyClubName: string | null;
  TotalDiscount: number | null;
  LoyaltyClubCartGuid: string | null;
}

export interface PatientSearchDatatype {
  Id: number;
  FirstName: string;
  LastName: string;
  Dob: string;
  PhoneNumber: PhoneType;
  Email: string;
}

export interface PhoneType {
  PhoneNumber: string;
  IsdCode: string;
}

export interface PatientSearchByPhoneModalProps {
  isVisible: boolean;
  toggle: () => void;
  addPromotionInCart: (code: string) => void;
  referAFriendPatientId: string | null;
  setReferAFriendPatientId: React.Dispatch<React.SetStateAction<string | null>>;
  codeApplied: string;
}

export interface AddLensWarrantyPayloadType {
  Items: [
    {
      ItemNumber: string;
      MasterProductId: number;
      ProductVariantId: number;
      VariantNumber: string;
    }
  ];
}

export interface LensWarrantyProductDataType {
  MasterProductId: number;
  ProductVariantId: number | null;
  VariantNumber: number | null;
  Code: string;
  Description: string;
  RetailPrice: number;
  FinalPrice: number;
  LoyaltyAttachType: string;
}

export interface EmployeePayrollModalProps {
  isVisible: boolean;
  toggle: () => void;
  employeePayrollId: string;
  setEmployeePayrollId: React.Dispatch<React.SetStateAction<string>>;
  codeApplied: string;
  addPromotionInCart: (code: string) => void;
}

export interface ManagerDiscountModalProps {
  isVisible: boolean;
  toggle: () => void;
  managerDiscountAmount: string;
  setManagerDiscountAmount: React.Dispatch<React.SetStateAction<string>>;
  managerDiscountConfigData: managerDiscountConfigDataType | null;
  codeApplied: string;
  addPromotionInCart: (code: string) => void;
  totalPurchasePrice: number;
  setManagerDiscountPayrollId: React.Dispatch<React.SetStateAction<string>>;
  managerDiscountPayrollId: string;
  userTypeCodesForManagerCredential: string[];
}

export interface managerDiscountConfigDataType {
  UserType: string;
  MaxAllowedDiscounts: {
    MG: number;
    Other: number;
  };
}

export interface ManagerDiscountPayrollModalProps {
  isVisible: boolean;
  toggle: () => void;
  managerDiscountPayrollId: string;
  setManagerDiscountPayrollId: React.Dispatch<React.SetStateAction<string>>;
  codeApplied: string;
  addPromotionInCart: (code: string) => void;
}

export interface LoyaltyPopUpModalProps {
  setCartLoyaltyPopUp: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
  cartId: string;
  userType: string;
  handleRedeemedLoyaltyPoint: (
    loyaltyId: number,
    cartGuid: string | null
  ) => Promise<void>;
  fetchRecaptchaToken: (action: string) => Promise<string | undefined>;
}

export interface MeasurementsDTO {
  LeftSegHt: number | null;
  RightSegHt: number | null;
  LeftOcHt: number | null;
  RightOcHt: number | null;
  LeftMonoPD: number | null;
  RightMonoPD: number | null;
}

export interface SecondPairPopUpModalProps {
  setShow2ndPairPopUp: React.Dispatch<React.SetStateAction<boolean>>;
  cartId: string;
  userType: string;
  fetchRecaptchaToken: (action: string) => Promise<string | undefined>;
}

export interface UsedRxListItemFromCartDTO {
  Id: null | number;
  PrescriptionId: null | number;
  RightBaseCurve: null | number;
  LeftBaseCurve: null | number;
  RightDiameter: null | number;
  LeftDiameter: null | number;
  RightSphere: null | number;
  LeftSphere: null | number;
  RightCylinder: null | number;
  LeftCylinder: null | number;
  RightAxis: null | number;
  LeftAxis: null | number;
  RightAdd: null | number;
  LeftAdd: null | number;
  RightMonoPd: null | number;
  LeftMonoPd: null | number;
  RightPin: null | number;
  LeftPin: null | number;
  RightPup: null | number;
  LeftPup: null | number;
  ExpirationDate: string;
  PatientPaperCaptureId: null | number;
  IsSpectacleRx: null | number;
  LeftBrandId: null | number;
  RightBrandId: null | number;
  LeftBrandName: null | string;
  RightBrandName: null | string;
  RightAddPowerText: null | string;
  LeftAddPowerText: null | string;
  RightMonoVisionType: null | string;
  LeftMonoVisionType: null | string;
  PrescriptionImageBase64String: null | string;
  CartPrescriptionPaperCaptureId: string;
}

export interface updateAutoShipFrequencyDTO {
  cartid: string;
  CartOrderId: string;
  OrderSubscriptionFrequency: number | null;
  IsSubscriptionOrder: boolean;
}
