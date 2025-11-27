import { Dispatch, MouseEventHandler, SetStateAction } from "react";
import { SelectOptions } from "./BaseInput.types";
import { PatientType } from "./demographics.types";
import { Dayjs } from "dayjs";
import { AlertColor } from "@mui/material";
import {
  CountryCodeOptionsDTO,
  RelationTypesOptionsDTO,
} from "@root/host/src/types/addPatientModal.types";

export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export type ButtonProps = {
  value: string;
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
};

export interface RelationshipCardTableProps {
  name: string;
  relation: string;
  patientId: string;
}

export interface FrameClubCardTableProps {
  activityDate: string;
  totalAvailable: string;
  totalRedeemed: string;
  tsfrTo: string;
  tsfrFrom: string;
  expired?: string;
}

export interface ContactClubCardTableProps {
  activityDate: string;
  totalAvailable: string;
  totalRedeemed: string;
  expired?: string;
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

export type cartItemSliderType = {
  name: string;
  price: string;
};

export interface ActivityTableProps {
  dateAndTime: string;
  channel: string;
  notificationMessage: string;
  status: string;
  action: string;
}

export interface PreferenceTableProps {
  id: string;
  type: string;
  email: boolean;
  sms: boolean;
  call: boolean;
  typeDetail: string;
  dateAndTime: string;
  associate: string;
}

export interface MarketingMessageTableProps {
  email: boolean;
  sms: boolean;
  call: boolean;
  dateAndTime: string;
  associate: string | null;
  modifiedDateAndTime: string | null;
  modifiedBy: string | null;
}

export interface CartTableProps {
  id: number;
  orderId: string;
  store: string;
  orderType: string;
  createdOn: string;
  cartStatus: string;
  balanceDue: string;
  shippingMode: string;
  action: string;
}

export interface ReceiptTableProps {
  id: number;
  receiptNumber: string;
  lastPaymentDate: string;
  orderType: string;
  store: string;
  prepaidOrProcessed: string;
  orderAmount: string;
  action: string;
}

export interface AppointmentsTableProps {
  Id: number;
  PatientId: number;
  Store: string;
  OnSiteDoctor: string;
  Start: string;
  End: string;
  Type: string;
  Status: string;
  ExamOnly: boolean;
  CreatedOn: string;
  Employee: string;
  BookingSource: string;
}

export interface AppointmentsHistoryTableProps {
  Id: number;
  AppointmentId: number;
  AddedOn: string;
  CreatedAt: string;
  EmployeeName: string;
  BookingSource: string;
  Details: string;
}

export interface PatientRxTabDTO {
  tabIndex: string;
  tabLabel: string;
}

export interface PatientEyeGlassRxMockDTO {
  date: string;
  expDate: string;
  rxType: string;
  type: string;
  action: string;
}

export interface RxHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
  options?: string[];
}

export interface ContactRxMockDTO {
  date: string;
  expDate: string;
  name: string;
  type: string;
  ehrRxid: string;
  cta: string;
}

export interface AfterVisitRxMockDTO {
  date: string;
  name: string;
  actions: string[];
}

export interface addRxPrescriptionDataType {
  [key: string]: {
    name: string;
    info: string;
    rightData: SelectOptions[];
    leftData: SelectOptions[];
  };
}

export interface rxPrescriptionHeaderDTO {
  name: string;
  inputType: string;
  options?: string[];
  default?: string;
  displayName: string;
  leftOptions?: string[];
  rightOptions?: string[];
  helpText: string;
}
export interface AddNewRxPrescriptionModalPropsDTO {
  backBtnFunction?: () => void;
  backBtnShow?: boolean;
  setContactModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  showBoth?: boolean;
  prescriptionType?: string;
  viewMode?: boolean;
  disableAllInputs?: boolean;
  headingTitle: string;
  showDropdown?: boolean;
  prescriptionHeaders?: rxPrescriptionHeaderDTO[];
  uploadImage: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  showDescription: boolean;
  addPrescription?: Function;
  brandHelpText?: string;
  baseCurveHelpText?: string;
  diameterHelpText?: string;
  patientId: string;
  storeId: string | number;
  type?: string;
  formValues?: any;
  selectedId?: number;
  userType: string;
  viewWithPdf?: boolean;
  buttonText?: string;
  showOnlyExpiryDate?: boolean;
  showSnackBar?: (text: string, type: AlertColor) => void;
  fetchRecaptchaToken?: (action: string) => Promise<string | undefined>;
  noDiagnosisCode?: boolean;
  noDoctorName?: boolean;
  noEmployeeName?: boolean;
  pdfSrc?: string;
  isPdfFile?: boolean;
  patientPaperCaptureId?: number;
  isRxRenewalFlow?: boolean;
  isAddPresFromCart?: boolean;
  eventId?: number | undefined;
  guestPaperCaptureId?: string;
}

export interface ContactRxPrescriptionDTO {
  backBtnFunction?: () => void;
  handleRenewBothBack?: () => void;
  showBoth?: boolean;
  backBtnShow?: boolean;
  buttonText?: string;
  showSnackBar?: (text: string, type: AlertColor) => void;
  setModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
  storeId: string | number;
  userType: string;
  uploadImage: boolean;
  headingTitle?: string;
  isOrderFlow: boolean;
  helpingTexts: helpingTextsDTO;
  addPrescription: Function;
  formvalues?: any;
  rxHeadersBasedOnBrand?: any;
  showOnlyExpiryDate?: boolean;
  disableAllInputs?: boolean;
  selectedId?: number;
  viewWithPdf?: boolean;
  noDiagnosisCode?: boolean;
  noDoctorName?: boolean;
  noEmployeeName?: boolean;
  pdfSrc?: string;
  isPdfFile?: boolean;
  patientPaperCaptureId?: number;
  fetchRecaptchaToken?: (action: string) => Promise<string | undefined>;
  isRxRenewalFlow?: boolean;
  eventId?: number | undefined;
  guestPaperCaptureId?: string;
  doNotShowButton?: boolean;
}

export interface rxBrandDataDTO {
  MasterProductId: number;
  ItemNumber: string;
  BrandId: number;
  BrandCode: string;
  BrandName: string;
  ImageUrl: string;
  IsActive: boolean;
  Sphere: number[];
  BaseCurve: number[];
  Diameter: number[];
  Axis: number[];
  AddPower: number[];
  Cylinder: number[];
  MonoVisionTypes: string[];
  RxHelpingTexts: {
    ConfigCode: string;
    ConfigValue: string;
  }[];
}
export interface rxHeadersBasedOnBrandDTO {
  leftBrand: rxBrandDataDTO | null;
  rightBrand: rxBrandDataDTO | null;
}
export interface helpingTextsDTO {
  baseCurveHelpText: string;
  diameterHelpText: string;
  sphereHelpText: string;
  cylinderHelpText: string;
  axisHelpText: string;
  addHelpText: string;
  brandHelpText: string;
}

export interface AddNewRxFormValuesDTO {
  value: string;
  error: boolean;
}

export interface DiagnosisCodesDTO {
  Code: string;
  Id: number;
  SequenceNumber: number;
}

export interface BaseCurveDiameter {
  BaseCurve: number;
  Diameter: number;
}

export interface BrandData {
  Id: number;
  Description: string;
  BaseCurveDiameters: BaseCurveDiameter[];
  [key: string]: any;
}
export interface descriptionFormValuesDTO {
  source: AddNewRxFormValuesDTO;
  doctorName: AddNewRxFormValuesDTO;
  expirationDate: {
    value: Dayjs | string;
    error?: boolean;
    errorMessage?: string;
  };
  diognosisCode: {
    value: DiagnosisCodesDTO[];
    error?: boolean;
  };
  employee: AddNewRxFormValuesDTO;
  [key: string]: AddNewRxFormValuesDTO | any;
}
export interface EyeFormValuesDTO {
  [key: string]: AddNewRxFormValuesDTO;
}

export interface AddNewRxPrescriptionFormDTO {
  description: descriptionFormValuesDTO;
  leftEye: EyeFormValuesDTO;
  rightEye: EyeFormValuesDTO;
  [key: string]: any;
}

export interface patientRelationshipType {
  Id: number;
  RelatedPatientId: number;
  Name: string;
  Relation: string;
  Date: string;
  PhoneNumber: string;
  IsdCode: string;
}

export interface unlinkPatientRelationshipPayloadType {
  patientId: number;
  phone?: phoneType;
  otp?: string;
  relatedToPatient?: number;
  IsConsentProvide?: boolean;
  storeId?: number;
}

export interface phoneType {
  phoneNumber: string;
  isdCode: string;
}

export interface AddNewRelationProps {
  setAddNewRelationModal: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
  setPatientId: React.Dispatch<React.SetStateAction<string>>;
  setAddRelationSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
  relatedPatientDataBySearch?: PatientType;
  setRelatedPatientDataBySearch: React.Dispatch<
    React.SetStateAction<PatientType | undefined>
  >;
  rowDataForEdit?: patientRelationshipType;
  patientData?: PatientDataTabPanelDTO;
  setIsAddEditRelationship?: React.Dispatch<React.SetStateAction<boolean>>;
  setConsentNotChange?: React.Dispatch<React.SetStateAction<boolean>>;
  isAddEditRelationship?: boolean;
  consentNotChange?: boolean;
}

export type PatientDatatype = {
  Id: number;
  FirstName: string;
  LastName: string;
  Dob: string;
  PhoneNumber: PhoneType;
  Email: string;
};

export interface PhoneType {
  PhoneNumber: string;
  IsdCode: string;
}

export interface AddRelationFormProps {
  relatedPatientDataBySearch?: PatientType;
  patientId: string;
  setPatientId: React.Dispatch<React.SetStateAction<string>>;
  setAddNewRelationModal: React.Dispatch<React.SetStateAction<boolean>>;
  setAddRelationSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
  rowDataForEdit?: patientRelationshipType;
  patientData?: PatientDataTabPanelDTO;
  setIsAddEditRelationship?: React.Dispatch<React.SetStateAction<boolean>>;
  setConsentNotChange?: React.Dispatch<React.SetStateAction<boolean>>;
  countryCodeOptions?: CountryCodeOptionsDTO[];
  relationTypesOptions?: RelationTypesOptionsDTO[];
  isAddEditRelationship?: boolean;
  consentNotChange?: boolean;
}

export interface AddRelationFormDTO {
  firstName: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  lastName: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  mobileNumber: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  countryCode: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  gender: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  dob: {
    value: Dayjs | null;
    error?: boolean;
    errorMessage?: string;
  };
  email: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  zipCode: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
  relationshipType: {
    value: string;
    error?: boolean;
    errorMessage?: string;
  };
}

export interface AddRelationshipPayloadType {
  patientId: number;
  firstName?: string;
  lastName?: string;
  dob?: string;
  email?: string;
  primaryPhoneNo?: phoneType;
  zipCode?: string;
  gender?: string;
  relationTypeId: number;
  relatedPatientId: number;
  createdAtStoreId?: number;
  storeId?: number;
  IsReverseRelationshipSelected: boolean;
}

export interface AddRelationSuccessModalProps {
  setAddRelationSuccessModal: React.Dispatch<React.SetStateAction<boolean>>;
  setOtpModal?: React.Dispatch<React.SetStateAction<boolean>>;
  relatedPatientDataBySearch?: PatientType;
  patientData: PatientDataTabPanelDTO;
  setPatientId: React.Dispatch<React.SetStateAction<string>>;
  setConsentNotChange?: React.Dispatch<React.SetStateAction<boolean>>;
  setAddNewRelationModal: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAddEditRelationship?: React.Dispatch<React.SetStateAction<boolean>>;
  isAddEditRelationship?: boolean;
  consentNotChange?: boolean;
  successMessage?: string;
}

export interface PatientTabPanelDTO {
  patientData: PatientDataTabPanelDTO;
  value: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
}

export interface PatientDataTabPanelDTO {
  id: string;
  Dob: string;
  Email: string;
  FirstName: string;
  LastName: string;
  PhoneNumber: string;
  IsdCode: string;
}

export interface PatientRelationshipDTO {
  patientData: PatientDataTabPanelDTO;
}

export interface EditRelationDataDTO {
  Id: number;
  FirstName: string;
  LastName: string;
  Dob: string;
  RelationshipTypeId: number;
  Gender: string;
  Email: string;
  Phone: {
    PhoneNumber: string;
    IsdCode: string;
  };
  IsConsentProvided: boolean;
  IsReverseRelationship: boolean;
  RelationshipName: string;
}

export interface UpdateRelationshipPayloadType {
  Id: number;
  PatientId: number;
  RelatedToPatientId: number;
  RelationshipTypeId: number;
  IsConsentProvided: boolean;
  Phone: {
    IsdCode: string;
    PhoneNumber: string;
  };
  storeId: number;
  IsReverseRelationshipSelected: boolean;
}

export interface PatientDataDTO {
  Id: string;
  Dob: string;
  Email: string;
  FirstName: string;
  LastName: string;
  PhoneNumber: string;
  IsdCode: string;
}

export interface PatientInsuranceGridDataType {
  Id: number;
  PatientId: number;
  ExpirationDate: string;
  IsActive: boolean;
  PlanName: string;
  CarrierName: string;
  RelationshipTypeName: string;
  Type: string;
  GuarantorName: string;
  Status: string;
  IsDeactivatedOnPlanActivation: boolean;
}
export interface PatientInsuranceGridProps {
  patientId: string;
  setIsAddNewPlanSection: React.Dispatch<React.SetStateAction<boolean>>;
  setRowDataEditForInsurance: React.Dispatch<
    React.SetStateAction<PatientInsuranceGridDataType | null>
  >;
  setIsCopyInsurance: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface AddInsuranceProps {
  setIsAddNewPlanSection: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
  rowDataEditForInsurance: PatientInsuranceGridDataType | null;
  setRowDataEditForInsurance: React.Dispatch<
    React.SetStateAction<PatientInsuranceGridDataType | null>
  >;
  setIsCopyInsurance: React.Dispatch<React.SetStateAction<boolean>>;
  isCopyInsurance: boolean;
}

export interface InsurancePlansDTO {
  IsGroupIdMandatory: boolean;
  IsMemberIdMandatory: boolean;
  IsEmployerNameMandatory: boolean;
  IsAuthorizationRequired: boolean;
  Id: number;
  Code: string;
  Description: string;
  IsExamAuthorizationRequired: boolean;
  IsMaterialAuthorizationRequired: boolean;
  IsBillingAddressRequired: boolean;
}

export interface EnterInsPlanInfoFormDTO {
  carrierType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  insuranceCarrierType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  insurancePlanType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  relationshipType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  expirationDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  memberId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  groupId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  materialAuthorization: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  examAuthorization: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  gender: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  employer: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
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
  dob: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface InsuranceCarrierCredentialDTO {
  Id: number;
  InsuranceCarrierId: number;
  StoreId: number;
  Website?: string;
  PhoneNumber?: string;
  ExamUsername: string | null;
  ExamPassword: string | null;
  MaterialUsername: string | null;
  MaterialPassword: string | null;
}

export interface EnterInsPlanInfoFormProps {
  setCarrierLoginInfo?: React.Dispatch<
    React.SetStateAction<InsuranceCarrierCredentialDTO | null>
  >;
  patientId: string;
  rowDataEditForInsurance?: PatientInsuranceGridDataType | null;
  setIsAddNewPlanSection?: React.Dispatch<React.SetStateAction<boolean>>;
  setBenefitSheetData?: React.Dispatch<
    React.SetStateAction<BenefitSheetDetailsData | null>
  >;
  isCopyInsurance?: boolean;
  handleClose?: () => void;
  setSnackBar?: (message: string, type: AlertColor) => void;
  isAddInsuranceFromOrder?: boolean;
}

export interface CheckEligibilityProps {
  carrierLoginInfo: InsuranceCarrierCredentialDTO | null;
  benefitSheetData: BenefitSheetDetailsData | null;
}

export interface CarrierLoginInfoProps {
  carrierLoginInfo: InsuranceCarrierCredentialDTO | null;
}

export interface PaperCaptureScanModalProps {
  openScanModal: boolean;
  setOpenScanModal: React.Dispatch<React.SetStateAction<boolean>>;
  setSmbFile: React.Dispatch<React.SetStateAction<string>>;
}

export interface AddInsurancePayloadType {
  Id: number | null;
  planId: number;
  expirationDate: string;
  memberId: string;
  groupId: string;
  preAuthorizationNumberExam: string;
  preAuthorizationNumberMaterial: string;
  employerName: string;
  Gender: string;
  policyHolderFirstName: string;
  policyHolderLastName: string;
  policyHolderDob: string;
  patientId: number;
  primaryPatientId: number | null;
  RelationshipTypeId: number | null;
  IsReverseRelationship: boolean | null;
  StoreId: string;
}

export interface EditInsuranceDataDTO {
  Id: number;
  ExpirationDate: string;
  Status: boolean;
  PlanName: string;
  CarrierName: string;
  RelationshipTypeName: string;
  Type: string;
  MemberId: string;
  GroupId: string;
  PreAuthorizationNumberExam: string;
  PreAuthorizationNumberMaterial: string;
  EmployerName: string;
  Gender: string;
  PolicyHolderFirstName: string;
  PolicyHolderLastName: string;
  PolicyHolderDob: string;
  PolicyHolderId: number;
  PolicyHolderPhone: {
    IsdCode: string;
    PhoneNumber: string;
  };
  PolicyHolderEmail: string;
  CarrierId: number;
  PlanId: number;
  IsReverseRelationship: boolean | null;
  RelationshipTypeId: number;
}

export interface BenefitSheetDetailsData {
  Id: number;
  InsuranceCarrier: {
    Id: number;
    Code: string;
    Description: string;
  };
  InsurancePlan: {
    Id: number;
    Code: string;
    Description: string;
  };
  SpecialInstructions: string | null;
  ModifiedOn: string;
  BillingBenefitSheetDetails: {
    Id: number;
    Description: string;
    CopayText: string;
  }[];
  MemberId: string;
  GroupId: string;
  PreAuthNumber: string;
  IsAuthRequired: boolean;
}

export interface PatientOverviewProps {
  patientData: PatientDataTabPanelDTO;
}

export interface PatientOverviewDTO {
  PatientId: number;
  FirstName: string;
  LastName: string;
  PatientSince: string;
  Dob: string;
  Gender: string;
  Email: string;
  PrimaryPhoneNo: {
    IsdCode: string;
    PhoneNumber: string;
  };
  PreferredLanguage: string;
  ZipCode: string;
  ShippingAddress: PatientOverviewShippingAddressDTO | null;
  IsAccountCreated: true;
  Relationships: PatientOverviewRelationshipDTO[];
  ProfileCompletionPercentage: number;
  Appointments: PatientOverviewAppointmentsDTO | null;
  IsIntakeCompleted: boolean | null;
  IntakeId: number | null;
  StoreVisited: string;
  DateOfVisit: string;
  OrderNumber: string;
  Notes: string;
  ProfilePicture: ProfilePictureDTO;
  PatientType: string | null;
  AverageVisitFrequency: number | null;
  LifetimeValue: number | null;
  Refund: number;
  RefundTotalAmount: number;
  Remake: number;
  AlertsFlag: boolean;
  TotalCredit: number;
  Insurance: PatientInsuranceDTO[];
  AverageOrder: number;
  BalanceDue: number;
  PrescriptionUsed: string;
  ProfileToolTip: string;
  LastPromoUsed: string;
  IsPrimaryAccount: boolean;
  TotalPatientCredit: number;
  TotalExamCredit: number;
  IsProfileLocked: boolean;
  IsStantonAccess: boolean;
  ImageUrl: string | null;
  StantonAccessExpirationDate: string | null;
  ShowEasyReorderAndSaveSection?: boolean;
  ShowEasyReorderAttentionIcon?: boolean;
}

export interface PatientInsuranceDTO {
  LastUsedOn: string;
  Plan: string;
  Carrier: string;
}

export interface PatientOverviewRelationshipDTO {
  PatientId: number;
  Name: string;
  Relation: string;
}

export interface PatientOverviewShippingAddressDTO {
  Id: number;
  AddressLine1: string;
  AddressLine2: string;
  ZipCode: string;
  State: string;
  Country: string;
  City: string;
  County: string;
  IsValid: boolean;
}

export interface PatientOverviewAppointmentsDTO {
  Today: Dayjs | null;
  Upcoming: Dayjs | null;
}

export interface UserCardProps {
  patientOverviewData: PatientOverviewDTO | null;
  setIsOverviewApiCall: Dispatch<SetStateAction<boolean>>;
  isOverviewApiCall: boolean;
}

export interface ProfilePictureDTO {
  FileContents: string;
  ContentType: string;
  FileDownloadName: string;
  LastModified: Dayjs | null;
  EntityTag: string | null;
  EnableRangeProcessing: boolean;
}

export interface RelationshipCardOverviewProps {
  patientOverviewData: PatientOverviewDTO | null;
}

export interface CircularBarOverviewProps {
  patientOverviewData: PatientOverviewDTO | null;
  setIsOverviewApiCall: React.Dispatch<React.SetStateAction<boolean>>;
  isOverviewApiCall: boolean;
}

export interface PatientActivitySectionProps {
  patientOverviewData: PatientOverviewDTO | null;
  canGetAllInsurance: boolean;
  canGetProductOrder: boolean;
}

export interface RefundOverviewSectionProps {
  patientOverviewData: PatientOverviewDTO | null;
  canGetProductOrder: boolean;
}

export interface InsuranceOverviewSectionProps {
  patientOverviewData: PatientOverviewDTO | null;
  canGetAllInsurance: boolean;
}

export interface ALertModalOverviewProps {
  modalOpen: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  patientOverviewData?: PatientOverviewDTO | null;
  patientId: string;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
  onClose?: () => void;
  isOCC?: boolean;
}

export interface AlertModalOverviewDTO {
  Id: number;
  Note: string;
  Category: string;
}

export interface PatientCreditModalProps {
  setCreditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  patientOverviewData: PatientOverviewDTO | null;
  setIsOverviewApiCall: React.Dispatch<React.SetStateAction<boolean>>;
  isOverviewApiCall: boolean;
  canAddCredit?: boolean;
}

export interface patientCreditDataType {
  Id: number;
  Type: string;
  SubType: string;
  Amount: number;
  Remarks: string;
  Store: string;
  CreatedBy: string;
  Date: string;
  Source: string;
  OrderNumber: string;
  OrderGroupId: number | null;
}

export interface PatientAddCreditModalProps {
  setAddCreditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  patientOverviewData: PatientOverviewDTO | null;
  setIsGridReload: React.Dispatch<React.SetStateAction<boolean>>;
  isGridReload: boolean;
  setIsOverviewApiCall: React.Dispatch<React.SetStateAction<boolean>>;
  isOverviewApiCall: boolean;
}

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
  handleContinueWithoutPrescription: () => void;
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

export interface LensMaterial {
  MasterProductId: number;
  ProductVariantId: number;
  LensMaterialId: number;
  LensMaterialName: string;
  LensMaterialDescription: string;
  ProductVariantNumber: null;
  IsFree: boolean;
  LensOptions: null | any[];
  ListPrice: number | null;
  SellingPrice: number | null;
}

export interface LensTypeOption {
  MasterProductId: number;
  ProductVariantId: number;
  ProductVariantNumber: null;
  LensTypeOptionId: number;
  LensTypeOptionName: string;
  IsFree: boolean;
  IsIncluded: boolean;
  ListPrice: number | null;
  SellingPrice: number | null;
}

export interface LensType {
  LensTypeId: number;
  LensTypeName: string;
  LensTypeCode: string;
  MasterProductId: number;
  ProductVariantId: number;
  ProductVariantNumber: null;
  ListPrice: number;
  SellingPrice: number;
  LensTypeOptions: LensTypeOption[];
  LensMaterials: LensMaterial[];
}

export interface prescriptionProps {
  toggle: () => void;
  isVisible: boolean;
  handleSubmit: () => void;
  data: LensType[] | [];
  productData: ProductDetailType | null;
  setUserLensMaterialSelection: Dispatch<SetStateAction<any>>;
  selectedPrescriptionId?: string;
  isPofEdit?: boolean;
  isPsfEdit?: boolean;
  isContinueWithOriginalFrame?: boolean;
  displaySnackbar?: (text: string, typeColor: AlertColor) => void;
}

export interface ProductDetailFrameDetailType {
  ProductName: string;
  VariantId: number;
  VariantNumber: string;
  ProductPrice: number;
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
  Variants: any[];
}

export interface ProductDetailImageType {
  AlternateText: string;
  ImageType: string;
  ImageUrl: string;
}
export interface ProductDetailContactDetailType {
  ProductName: string;
  ProductDescription: string;
  VariantNumber: string;
  ProductPrice: number | null;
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
}

export interface ProductDetailType {
  ProductType: string;
  FrameDetail: ProductDetailFrameDetailType | null;
  ContactLensDetail: ProductDetailContactDetailType | null;
}
