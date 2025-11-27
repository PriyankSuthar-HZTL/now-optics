import { Dispatch, SetStateAction } from "react";
import { LensType } from "./lensSelection.type";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { AlertColor } from "@mui/material";
import {
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@root/patient/src/types/Patient.types";
import { UsedRxListItemFromCartDTO } from "./Cart.types";

export interface details {
  image: string;
  description: string;
}

export interface specifications {
  name: string;
  value: string;
}

export interface selectLensesProps {
  toggle: () => void;
  isVisible: boolean;
  handleAddPrescription: () => void;
  handleFindPrescription: () => void;
  handleContinueWithoutPrescription?: () => void;
}

export interface addPrescriptionProps {
  toggle: () => void;
  isVisible: boolean;
  myAccountAddPrescription?: boolean;
  handleShowPrescription: () => void;
  handleSave: (data: addedDataType) => void;
  handleBack: () => void;
}

export interface addedDataType {
  [key: string]: {
    right: string;
    left: string;
  };
}

export interface findPrescriptionProps {
  toggle: () => void;
  isVisible: boolean;
  handleBackClick: () => void;
}

export interface addNewPrescriptionPopupDataType {
  heading: string;
  description: string;
  leftDescription?: string;
  rightDescription?: string;
}

export interface addNewPrescriptionDataType {
  name: string;
  title: string;
  info: addNewPrescriptionPopupDataType;
  rightData?: string[];
  leftData?: string[];
  type: string;
}

export interface addNewPrescriptionUserInputType {
  [key: string]: {
    right: string;
    left: string;
  };
}

export interface addNewContactsPrescriptionDataType {
  name: string;
  title: string;
  info: addNewPrescriptionPopupDataType;
  options?: string[];
  type: string;
}

export interface prescriptionSummaryType {
  frame_price_before: number;
  frame_price_after: number;
  subtotal: number;
}

export interface prescriptionProps {
  toggle: () => void;
  isVisible: boolean;
  handleSubmit: () => void;
  data?: LensType[] | [];
  productData: ProductDetailType | null;
  setUserLensMaterialSelection?: Dispatch<SetStateAction<any>>;
  selectedPrescriptionId?: string;
  isPofEdit?: boolean;
  isPsfEdit?: boolean;
  isContinueWithOriginalFrame?: boolean;
  displaySnackbar?: (text: string, typeColor: AlertColor) => void;
}

export interface prescriptionPageConstantsTypes {
  alert_title: string;
  add_promocode_button_text: string;
  add_insurance_button_text: string;
  frame_price: string;
  lense_selection: string;
  subtotal: string;
  dollar: string;
  viewPromotion: string;
}

export interface rightDetailsType {
  productData: ProductDetailType | null;
  handleColorUpdate: (colorObject: ProductDetailVariantType) => void;
  selectedColor?: ProductDetailVariantType;
  toggleSelectLensesModal: (isFrameOnly?: boolean) => void;
  userType?: string;
  toggleSelectPatientModal: (state: boolean) => void;
  toggleStockQuantityModal: (state: boolean) => void;
  selectedLensPack: number | null;
  setSelectedLensPack: Dispatch<SetStateAction<number | null>>;
  setIsFrameOnly: Dispatch<SetStateAction<boolean>>;
  currentStockQuantity: string;
  isCDC: boolean;
  contactBoxSelection: { [type: string]: number };
  setContactBoxSelection: React.Dispatch<
    React.SetStateAction<{
      [type: string]: number;
    }>
  >;
  selectedContactColor?: ColorType;
  handleContactLensColorChange?: (color: ColorType) => void;
  setShowSingleLensWarningModel: Dispatch<SetStateAction<boolean>>;
  patientId?: string;
  userId?: string;
  selectedLens?: SelectedLensType;
  setSelectedLens: Dispatch<SetStateAction<SelectedLensType | undefined>>;
  patientGuestStockQuantity?: number | null;
  handleAddToCart: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  setShowSearchScreen?: React.Dispatch<React.SetStateAction<boolean>>;
  IsDirectSupplyFromVendor: boolean;
  storeDcStockQty: {
    storeStockQty: number;
    dcStockQty: number;
  };
  loading: boolean;
  onGuestSelectLensesClick: (isSpectacleRx?: boolean) => void;
  easyReorderData?: EasyReorderDataDetails | null;
  isEasyReorderChecked?: boolean;
  setIsEasyReorderChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
  setSelectedEasyReorderFrequency?: React.Dispatch<
    React.SetStateAction<FrequencyDTO | null>
  >;
  warningAlertForEasyReorder?: string;
  setWarningAlertForEasyReorder?: React.Dispatch<React.SetStateAction<string>>;
}

export interface imageWrapperProps {
  image360Url: string | null;
  productData: ProductDetailType | null;
}

export interface view360PropsType {
  numImages: number;
  isOpen: boolean;
  toggle: () => void;
  imageUrl: string;
  sku: string;
  threeSixtyImages: string[];
}

export interface selectPatientModalPropsType {
  toggle: () => void;
  isVisible: boolean;
  handleShowPrescription: () => void;
  setFaViewSelectedUser: Dispatch<
    SetStateAction<selectPatientDataTypes | null>
  >;
  handleAddNewPrescriptionClick: () => void;
  handleAddToCart: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  isFrameOnly: boolean;
  setSelectedPrescriptionId: Dispatch<SetStateAction<number | undefined>>;
  selectedPrescriptionId?: number;
  isOtc?: boolean;
  selectedOtcProductQty?: number;
  contactBoxSelection: { [type: string]: number };
  brandName: string;
  setShowBrandChangeModel: Dispatch<SetStateAction<boolean>>;
  patientId?: string;
  selectedPatient: selectPatientDataTypes | null;
  setSelectedPatient: Dispatch<SetStateAction<selectPatientDataTypes | null>>;
  setShowSingleLensWarningModel: Dispatch<SetStateAction<boolean>>;
  showSearchScreen: boolean;
  setShowSearchScreen: Dispatch<SetStateAction<boolean>>;
  selectedLens?: SelectedLensType;
  productType?: string;
  userType?: string;
  eyeglassValues: any;
  setEyeglassValues: Dispatch<SetStateAction<any>>;
  getVariantIdForContactRx: Function;
  brandId?: number;
  isBrandSame?: (
    leftBrandId: number | null,
    rightBrandId: number | null
  ) => boolean;
  selectedStore?: string;
  onNext?: Function;
  setSelectedPrescriptionInfo: Dispatch<SetStateAction<any>>;
}

export interface stockQuantityModalPropsType {
  toggle: () => void;
  isVisible: boolean;
  productVariantId: string;
  productCode?: string;
  currentStockQuantity: string;
  productVariantNumber: string;
}

export interface prescriptionFoundViewPropsType {
  toggle: () => void;
  handlePrescriptionfoundBack: () => void;
  showPrescription: () => void;
  selectedPrescriptionId?: number;
  userType?: string;
  productType?: string;
  contactBoxSelection: { [type: string]: number };
  brandName?: string;
  setShowBrandChangeModel: Dispatch<SetStateAction<boolean>>;
  eyeglassValues?: any;
  setEyeglassValues?: Dispatch<SetStateAction<any>>;
  brandId?: number;
}

export interface ChangeBrandModelType {
  handleAddContactRx: () => void;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  toggle: () => void;
  userType?: string;
  productBrand?: string;
  leftPrescriptionBrand?: string;
  rightPrescriptionBrand?: string;
}

export interface prescriptionNotFoundViewPropsType {
  toggle: () => void;
  type: string;
  continueWithoutPrescriptionVisible?: boolean;
  handleShowPrescription: () => void;
  userType?: string;
  handleAddNewPrescriptionClick: () => void;
}

export interface SingleLensWarningModelType {
  contactBoxSelection?: { [type: string]: number };
  productName?: string;
  productBrand?: string;
  colorId?: number;
  masterProductId?: string;
  model?: string;
  variantId?: number;
  patientId?: string | null;
  userType?: string;
  userId?: string;
  setModelOpen: Dispatch<SetStateAction<boolean>>;
  setShowSelectPatientModal: Dispatch<SetStateAction<boolean>>;
  toggleSelectLensesModal: (isFrameOnly?: boolean) => void;
  brandId?: number;
  setShowSearchScreen?: React.Dispatch<React.SetStateAction<boolean>>;
  productEligibleForEasyReorder?: boolean;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
}

export interface SelectedLensType {
  lensType?: "left" | "right";
  lensQuantity?: number;
  patientId?: string | null;
  productName?: string;
  productBrand?: string;
  colorId?: number;
  masterProductId?: string;
  model?: string;
  variantId?: number;
  brandId?: number;
  productEligibleForEasyReorder?: boolean;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
}

export interface PrescriptionLoadingViewPropsType {
  toggle: () => void;
  selectedPatient: {
    Id: number;
    FirstName?: string;
    LastName?: string;
    Email?: string;
    Dob?: string;
    PhoneNumber?: {
      IsdCode?: string;
      PhoneNumber?: string;
    };
  } | null;
  handleLoadingScreenContinue: (selectedPrescriptionId: number) => void;
  userType?: string;
  productType?: string;
  setShowPrescriptionLoading?: Dispatch<SetStateAction<boolean>>;
  setShowPrescriptionNotFound?: Dispatch<SetStateAction<boolean>>;
  handleShowPrescription?: () => void;
  handleAddNewPrescriptionClick: () => void;
  patientId?: string;
  setSelectedPrescriptionData?: Dispatch<SetStateAction<any>>;
  storeId?: string;
  setSelectedPrescriptionId?: Dispatch<SetStateAction<any>>;
  setSelectedPrescriptionInfo?: Dispatch<SetStateAction<any>>;
  isOrderFlow?: boolean;
}

export interface contactAddPrescriptionProductType {
  name?: string;
  brand?: string;
  pack?: number | null;
  image: string;
}

export interface contactAddPrescriptionModalProps {
  toggle: () => void;
  isVisible: boolean;
  products: { [name: string]: contactAddPrescriptionProductType };
  handleShowPrescription: () => void;
  handleSave: (data: addedDataType) => void;
}

export interface contactsAddPrescriptionLensInputFormProps {
  data: contactAddPrescriptionProductType;
  type: string;
  addedData: addedDataType;
  setAddedData: Dispatch<SetStateAction<addedDataType>>;
}

export interface stockQuantitySearchListProps {
  userInput: string;
}

export interface stockQualityModalDataType {
  storeId: string;
  location: string;
  quantity: number;
}

export interface GetQueryParamsType {
  email?: string;
  filters?: string;
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
}

export interface EyeGlassType {
  CanBeEdited: boolean;
  Date: string;
  ExpirationDate: string;
  Id: number;
  PatientPaperCaptureId: number;
  RxType: string;
  SourceType: string;
  IsExpired?: boolean;
  IsSpectacleRx?: boolean;
}

export type Order = "asc" | "desc";

export interface stockQuantityDataType {
  Id: number;
  StoreNumber: string;
  StoreLocation: string;
  StoreQuantity: number;
}

// API data Types

export interface ProductDetailVariantType {
  Id: number;
  Description: string;
  VariantNumber: string | null;
  ColorId: number | null;
  ColorDescription: string | null;
  ManufacturerColor: string;
  Model?: string;
  ProductName?: string;
}

export interface ProductDetailFrameDetailType {
  ProductName: string;
  VariantId: number;
  VariantNumber: string;
  Price: number;
  PromotionApplied: null;
  Description: string;
  LensHeight: number | null;
  FrameWidth: number;
  BridgeWidth: number;
  LensWidth: number;
  TempleLength: number;
  Model: string;
  EyeSize: number;
  Material: string;
  Type: string;
  Gender: string;
  FrameType: string;
  Shape: string;
  MasterProductId: number | null;
  Color: string | null;
  ManufacturerColor: string;
  Images: ProductDetailImageType[];
  Variants: ProductDetailVariantType[];
  Brand?: string;
  ListPrice?: number;
  DiscountText?: string;
}

export interface ProductDetailImageType {
  AlternateText: string;
  ImageType: string;
  ImageUrl: string;
}
export interface ProductDetailContactDetailType {
  ProductName: string;
  ProductDescription: string;
  VariantId: number;
  VariantNumber: string;
  ListPrice: number | null;
  Price: number | null;
  PromotionApplied: null;
  Description: string;
  Model: string;
  MasterProductId?: string;
  VisionType: string;
  Material: string;
  Manufacturer: string;
  Brand: string;
  ContactType: string;
  WaterContent: number;
  AnnualSupplyQty: number;
  BoxQty: number;
  DaysSupply: number;
  Images: ProductDetailImageType[];
  PackSizes: PackType[];
  Colors: ColorType[];
  PromotionalMessage: string;
  SupplyText: string;
  Shape?: string;
  FrameType?: string;
  Type?: string;
  SubBrand?: string;
  SubBrandId?: number;
  RightQty?: number | null;
  LeftQty?: number | null;
  RebateUrl?: string;
  EasyReOrderFrequency?: EasyReorderDataDetails | null;
}

export interface ColorType {
  ColorId: number;
  Color: string;
}

export interface PackType {
  BoxQty: number;
  IsSelected: boolean;
  MasterProductId: number;
  Model: string;
  ProductName: string;
  SupplyText?: string;
  IsAnnualSupply?: boolean;
  SixMonthsPromotionalPrice?: number;
  SixMonthsPromotionalPriceText?: string;
  SixMonthsRebatePrice?: number;
  SixMonthsRebatePriceText?: string;
  IsDiagnostic?: boolean;
}

export interface OtcProductDetailType {
  MasterProductId: number;
  ProductName: string;
  ProductDescription: string;
  ProductGroupName?: string;
  ListPrice: number;
  Price: number;
  Description: string;
  Model: string;
  Manufacturer: string;
  Brand: string | null; // todo check with masood if we can get brand null as well or not
  MaxSaleQuanity: number;
  Images: ProductDetailImageType[];
  VariantId: string;
  BoxQty: number;
  SupplyDetails: {
    NumberOfMonths: number;
    Quantity: number;
  }[];
  Ingredients: string;
  OtherIngredients: string;
  RecommendedFor: string;
  Directions: string;
  Quantity?: number | null;
  EasyReOrderFrequency?: EasyReorderDataDetails | null;
  DiscountText?: string;
}
export interface ProductDetailType {
  ProductType: string;
  FrameDetail?: ProductDetailFrameDetailType | null;
  ContactLensDetail: ProductDetailContactDetailType | null;
  OtcDetail: OtcProductDetailType | null;
  FreeShippingText?: string;
}
export interface CommonTableSkeletonProps {
  rows: number;
  columns: number;
  headSkeletonHeight: number;
  bodySkeletonHeight: number;
  dontShowHeader?: boolean;
}

export interface ViewPromotionData {
  Code: string;
  Description: string;
  DisclaimerMessage: string;
  Id: number;
  IsEmployeePayrollIdRequired: boolean;
  IsEmployeePromotion: boolean;
  IsPromotionApplied: boolean;
  RequiredPaperCaptureCategoryId: null | number;
}

export interface ViewPromotionProps {
  handleClose: () => void;
  isVisible: boolean;
  masterProductIds: number[];
  data: ViewPromotionData[] | null;
}

export interface EasyReorderDataDetails {
  ProductType: string;
  CurrentDiscountPercentage: string;
  CurrentDiscountText: string;
  FutureDiscountPercentage: string;
  FutureDiscountText: string;
  Frequencies: FrequencyDTO[];
}

export interface FrequencyDTO {
  MonthValue: number;
  MonthText: string;
}

export interface ReorderAndSaveSectionProps {
  easyReorderData: EasyReorderDataDetails;
  isChecked?: boolean;
  setIsChecked?: Dispatch<SetStateAction<boolean>>;
  selectedFrequency?: FrequencyDTO | null;
  setSelectedFrequency?: Dispatch<SetStateAction<FrequencyDTO | null>>;
  warningAlertForEasyReorder?: string;
}

export interface ProductDetailsProps {
  isLoading: boolean;
  productData: ProductDetailType | null;
  userType: string | undefined;
  userId: string | undefined;
  id: string;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  unbxdTrackOrder: (payload: any) => void;
  selectedStore: string;
  storeNumber: number;
  selectedPatient: selectPatientDataTypes | null;
  setSelectedPatient: Dispatch<SetStateAction<selectPatientDataTypes | null>>;
  prescriptionPatientId: string;
}

export interface FrameDetailsProps {
  frameDetails: ProductDetailType | null;
  userType?: string;
  userId?: string;
  patientGuestStockQuantity?: number | null;
  currentStockQuantity?: string;
  isloading?: boolean;
  storeDcStockQty?: {
    storeStockQty: number;
    dcStockQty: number;
  };
  IsDirectSupplyFromVendor?: boolean;
  toggleStockQuantityModal?: (state: boolean) => void;
  patientId?: number;
  toggleSelectPatientModal?: (state: boolean) => void;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string,
    patientFrameOnly?: boolean,
    masterProductIds?: number[]
  ) => Promise<void>;
  toggleSelectLensesModal?: (isFrameOnly?: boolean) => void;
  setIsFrameOnly?: Dispatch<SetStateAction<boolean>>;
  setShowSearchScreen?: Dispatch<SetStateAction<boolean>>;
  onGuestSelectLensesClick?: (isSpectacleRx?: boolean) => void;
}

export interface FrameDetailsSharedrops {
  userType?: string;
  userId?: string;
  patientGuestStockQuantity?: number | null;
  currentStockQuantity?: string;
  isloading?: boolean;
  storeDcStockQty?: {
    storeStockQty: number;
    dcStockQty: number;
  };
  IsDirectSupplyFromVendor?: boolean;
  toggleStockQuantityModal?: (state: boolean) => void;
  patientId?: number;
  toggleSelectPatientModal?: (state: boolean) => void;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string,
    patientFrameOnly?: boolean,
    masterProductIds?: number[]
  ) => Promise<void>;
  toggleSelectLensesModal?: (isFrameOnly?: boolean) => void;
  setIsFrameOnly?: Dispatch<SetStateAction<boolean>>;
  setShowSearchScreen?: Dispatch<SetStateAction<boolean>>;
  onGuestSelectLensesClick?: (isSpectacleRx?: boolean) => void;
}

export interface FrameOverviewSectionProps {
  frameDetails: ProductDetailType;
  overviewProps: FrameDetailsSharedrops;
}

export interface EyecareDetailProps {
  eyeCareDetails: ProductDetailType | null;
  userType?: string;
  currentStockQuantity?: string;
  isloading?: boolean;
  IsDirectSupplyFromVendor?: boolean;
  patientGuestStockQuantity?: number | null;
  setSelectedOtcProductQty?: React.Dispatch<React.SetStateAction<number>>;
  selectedOtcProductQty?: number;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  setSelectedPatient?: React.Dispatch<
    React.SetStateAction<selectPatientDataTypes | null>
  >;
  toggleSelectPatientModal?: (state: boolean) => void;
  storeDcStockQty?: {
    storeStockQty: number;
    dcStockQty: number;
  };
  easyReorderData?: EasyReorderDataDetails | null;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
  setSelectedEasyReorderFrequency?: React.Dispatch<
    React.SetStateAction<FrequencyDTO | null>
  >;
}

export interface EyecareDetailsSharedrops {
  userType?: string;
  currentStockQuantity?: string;
  isloading?: boolean;
  IsDirectSupplyFromVendor?: boolean;
  patientGuestStockQuantity?: number | null;
  setSelectedOtcProductQty?: React.Dispatch<React.SetStateAction<number>>;
  selectedOtcProductQty?: number;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  setSelectedPatient?: React.Dispatch<
    React.SetStateAction<selectPatientDataTypes | null>
  >;
  toggleSelectPatientModal?: (state: boolean) => void;
  storeDcStockQty?: {
    storeStockQty: number;
    dcStockQty: number;
  };
  easyReorderData?: EasyReorderDataDetails | null;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
  setSelectedEasyReorderFrequency?: React.Dispatch<
    React.SetStateAction<FrequencyDTO | null>
  >;
}

export interface EyecareverviewSectionProps {
  eyeCareDetails: ProductDetailType;
  overviewProps: EyecareDetailsSharedrops;
}

export interface ContactLensDetailProps {
  contactDetails: ProductDetailType | null;
  userType?: string;
  userId?: string;
  selectedLens?: SelectedLensType;
  setSelectedLens?: Dispatch<SetStateAction<SelectedLensType | undefined>>;
  easyreorderData?: EasyReorderDataDetails | null;
  warningAlertForEasyReorder?: string;
  setWarningAlertForEasyReorder?: Dispatch<SetStateAction<string>>;
  contactBoxSelection?: {
    [type: string]: number;
  };
  setContactBoxSelection?: React.Dispatch<
    React.SetStateAction<{
      [type: string]: number;
    }>
  >;
  selectedContactColor?: ColorType;
  toggleSelectLensesModal?: (isFrameOnly?: boolean) => void;
  setSelectedLensPack?: React.Dispatch<React.SetStateAction<number | null>>;
  selectedColor?: ProductDetailVariantType;
  setShowSingleLensWarningModel?: React.Dispatch<React.SetStateAction<boolean>>;
  setShowSearchScreen?: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSelectPatientModal?: (state: boolean) => void;
  handleContactLensColorChange?: (color: ColorType) => void;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  isCDC?: boolean;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
  setSelectedEasyReorderFrequency?: React.Dispatch<
    React.SetStateAction<FrequencyDTO | null>
  >;
}

export interface ContactLensSharedProps {
  userType?: string;
  userId?: string;
  selectedLens?: SelectedLensType;
  setSelectedLens?: Dispatch<SetStateAction<SelectedLensType | undefined>>;
  easyreorderData?: EasyReorderDataDetails | null;
  warningAlertForEasyReorder?: string;
  setWarningAlertForEasyReorder?: Dispatch<SetStateAction<string>>;
  contactBoxSelection?: {
    [type: string]: number;
  };
  setContactBoxSelection?: React.Dispatch<
    React.SetStateAction<{
      [type: string]: number;
    }>
  >;
  selectedContactColor?: ColorType;
  toggleSelectLensesModal?: (isFrameOnly?: boolean) => void;
  setSelectedLensPack?: React.Dispatch<React.SetStateAction<number | null>>;
  selectedColor?: ProductDetailVariantType;
  setShowSingleLensWarningModel?: React.Dispatch<React.SetStateAction<boolean>>;
  setShowSearchScreen?: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSelectPatientModal?: (state: boolean) => void;
  handleContactLensColorChange?: (color: ColorType) => void;
  handleAddToCart?: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string
  ) => void;
  isCDC?: boolean;
  selectedEasyReorderFrequency?: FrequencyDTO | null;
  setSelectedEasyReorderFrequency?: React.Dispatch<
    React.SetStateAction<FrequencyDTO | null>
  >;
}

export interface ContactLensOverviewSectionProps {
  contactDetails: ProductDetailType;
  overviewProps: ContactLensSharedProps;
}

export interface ModalSectionProps {
  toggleSelectLensesModal: (isFrameOnly?: boolean | undefined) => void;
  showSelectLensesModal: boolean;
  handleAddPrescription: () => void;
  handleFindPrescription: () => void;
  handleContinueWithoutPrescription: () => void;
  showAddPrescriptionModal: boolean;
  setShowAddPrescriptionModal: React.Dispatch<React.SetStateAction<boolean>>;
  addPrescriptionHeaders: any;
  handleAddPrescriptionSave: (data: any) => void;
  selectedStore: string;
  userType?: string;
  userId?: string;
  prescriptionPatientId: string;
  productData: ProductDetailType | null;
  showContactAddPrescriptionModal: boolean;
  setShowContactAddPrescriptionModal: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  rxHelpingTexts: helpingTextsDTO;
  rxHeadersBasedOnBrand: rxHeadersBasedOnBrandDTO;
  togglefindPrescriptionModal: () => void;
  showFindPrescriptionModal: boolean;
  handlefindPrescriptionBackClick: () => void;
  togglePrescriptionPage: () => void;
  showPrescriptionPage: boolean;
  handleAddToCart: (
    isFrame?: boolean | undefined,
    orderTypeCode?: string | undefined,
    qty?: number | undefined,
    orderCategoryCode?: string | undefined,
    patientFrameOnly?: boolean | undefined,
    masterProductIds?: number[] | undefined
  ) => Promise<void>;
  lensTypeSelectionData: [] | LensType[];
  setUserLensMaterialSelection: React.Dispatch<any>;
  showSelectPatientModal: boolean;
  handleOpenSelectPatient: () => void;
  handleShowPrescription: () => void;
  setFaViewSelectedUser: React.Dispatch<
    React.SetStateAction<selectPatientDataTypes | null>
  >;
  handleAddNewPrescriptionClick: () => void;
  isFrameOnly: boolean;
  setSelectedPrescriptionId: React.Dispatch<
    React.SetStateAction<number | undefined>
  >;
  selectedPrescriptionId: number | undefined;
  selectedOtcProductQty: number;
  contactBoxSelection: {
    [type: string]: number;
  };
  setShowBrandChangeModel: React.Dispatch<React.SetStateAction<boolean>>;
  selectedPatient: selectPatientDataTypes | null;
  setSelectedPatient: React.Dispatch<
    React.SetStateAction<selectPatientDataTypes | null>
  >;
  setShowSingleLensWarningModel: React.Dispatch<React.SetStateAction<boolean>>;
  showSearchScreen: boolean;
  setShowSearchScreen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedLens: SelectedLensType | undefined;
  eyeglassValues: any;
  setEyeglassValues: React.Dispatch<React.SetStateAction<any>>;
  getVariantIdForContactRx: (
    prescriptionId: number,
    prescriptionData: any,
    saveAndAddToCart?: ((selectedPrescriptionId: number) => void) | undefined
  ) => Promise<void>;
  isBrandSame: (
    leftEyeBrandId: number | null,
    rightEyeBrandId: number | null
  ) => boolean;
  onNext: () => void;
  setSelectedPrescriptionData: React.Dispatch<React.SetStateAction<any>>;
  showStockQuantityModal: boolean;
  toggleStockQuantityModal: (state: boolean) => void;
  currentStoreStockQuantity: string;
  showPrescriptionLoadingView: boolean;
  setShowPrescriptionLoadingView: React.Dispatch<React.SetStateAction<boolean>>;
  handleLoadingScreenContinue: (selectedPrescriptionId: number) => void;
  setShowPrescriptionNotFound: React.Dispatch<React.SetStateAction<boolean>>;
  showBrandChangeModel: boolean;
  handleAddContactRx: () => Promise<void>;
  handleOpenCloseSelectPatient: () => void;
  selectedPrescriptionData: any;
  showPrescriptionFound: boolean;
  setShowPrescriptionFound: React.Dispatch<React.SetStateAction<boolean>>;
  showPrescriptionNotFound: boolean;
  showSingleLensWarningModel: boolean;
  selectedContactColor: ColorType | undefined;
  setShowSelectPatientModal: React.Dispatch<React.SetStateAction<boolean>>;
  easyReorderData: EasyReorderDataDetails | null;
  selectedEasyReorderFrequency: FrequencyDTO | null;
  showLoginPopUp: boolean;
  setShowLoginPopUp: React.Dispatch<React.SetStateAction<boolean>>;
  setSnackBar: (message: string, type: AlertColor) => void;
  showSamePrescriptionModalCnf: boolean;
  setShowSamePrescriptionModalCnf: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  usedRxxListForSamePrescription: UsedRxListItemFromCartDTO[];
  savePrescriptionAddToCart: (data: any) => void;
  setOpenRxListForGuest: React.Dispatch<React.SetStateAction<boolean>>;
  openRxListForGuest: boolean;
  prescriptionCount: number;
  rowsPerPage: number;
  rowsPerPageChange: (rowsPerPage: number) => void;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}
