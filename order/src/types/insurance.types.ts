import { AlertColor } from "@mui/material";
import dayjs from "dayjs";
export interface PaperCaptureUploadModalProps {
  setOpenPaperCaptureUploadModal: React.Dispatch<React.SetStateAction<boolean>>;
  headingText: string;
  dragNDropText: string;
  descriptionText?: string;
  sectionHeading?: string;
  patientId: string;
  getPapers?: () => Promise<void>;
  isPaperCaptureFromPromotionsModal?: boolean;
  paperCaptureCategoryResponse?: {
    PaperCaptureCategoryId: number;
    PromoCodeApplied: string;
  };
  addPromotionInCart?: (code: string) => void;
  cartId?: string;
  isFromOrder?: boolean;
  setSnackbar?: (message: string, type: AlertColor) => void;
  fetchRecaptchaToken?: (action: string) => Promise<string | undefined>;
}

export interface listOfInsuranceDTO {
  IsReferringPhysicianNameMandatory: boolean;
  IsReferringPhysicianNpiMandatory: boolean;
  IsAdvancedBeneficiaryNoticeMandatory: boolean;
  IsSurgeryDateMandatory: boolean;
  Id: number;
  Code: string;
  Description: string;
  PatientInsurancePlanId?: number | null;
  IsBillingAddressRequired: boolean;
}

export interface ApplyInsuranceProps {
  handleClose: () => void;
  IsReferringPhysicianNameMandatory: boolean;
  IsReferringPhysicianNpiMandatory: boolean;
  IsAdvancedBeneficiaryNoticeMandatory: boolean;
  IsSurgeryDateMandatory: boolean;
  selectedOrderCartId: string | number;
  insuranceDataGrid: InsuranceDataDTO[];
  insuranceData: listOfInsuranceDTO | null;
  fetchInsuranceDataGrid: () => Promise<void>;
  setRefetchCartDetails: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface selectedInsuranceDTO {
  [key: string]: listOfInsuranceDTO | null;
}

export interface FormFieldDTO {
  value: string | null | dayjs.Dayjs;
  errorMsg: string;
  isReqiured: boolean;
}

export interface FormDTO {
  [key: string]: FormFieldDTO;
}

export interface OrderCartProductInsuranceDataDTO {
  OrderCartProductId: string;
  ProductType: string;
  ProductCode: string | null;
  ProductName: string | null;
  ProductRetailPrice: number;
  Savings: number;
  PatientResponsibility: number;
  Copay: number | null;
  CopayInString?: string;
  IsCopayFieldDisabled?: boolean;
}

export interface InsuranceDataDTO {
  OrderCartId: string;
  OrderCartNo: string;
  OrderTypeId: string;
  InsurancePlanId: string | null;
  InsurancePlanDescription: string | null;
  TotalPatientResponsibility: number;
  TotalCopay: number | null;
  TotalRetailPrice: number;
  TotalSavings: number;
  TotalAllowance: number;
  ReferringPhysicianName: string | null;
  ReferringPhysicianNpi: string | null;
  LeftEyeSurgeryDate: string | null;
  RightEyeSurgeryDate: string | null;
  PatientInsurancePlanId: string | null;
  OrderCartProductInsuranceData: OrderCartProductInsuranceDataDTO[];
  OrderType?: string;
}

export interface UpdateInsuranceCopayDTO {
  cartId: number | string;
  orderCartId: string;
  insurancePlanId: number;
  insurancePlanDescription: string;
  patientInsurancePlanId: number | null;
  totalCopay: number;
  referringPhysicianName: string;
  referringPhysicianNpi: string;
  leftEyeSurgeryDate: string;
  rightEyeSurgeryDate: string;
  orderCartProductInsuranceData: {
    orderCartProductId: string;
    copay: string;
  }[];
}
