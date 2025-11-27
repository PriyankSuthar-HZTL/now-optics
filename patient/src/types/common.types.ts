import { AlertColor } from "@mui/material";
import {
  PatientDataTabPanelDTO,
  patientRelationshipType,
} from "./Patient.types";
import { PatientType } from "./demographics.types";

export interface OtpDTO {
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

export interface MobileOtpDTO {
  props: MobileOtpPropsType;
}

export interface MobileOtpPropsType {
  mobileOtpModal: boolean;
  setMobileOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
  rowDataForUnlink?: patientRelationshipType;
  patientId?: string;
  setPatientId?: React.Dispatch<React.SetStateAction<string>>;
  setDeleteModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  patientData?: PatientDataTabPanelDTO;
  relatedPatientDataBySearch?: PatientType;
  otpSendForAddRelation?: boolean;
  otpSendForEditRelation?: boolean;
  isConsentProvided?: boolean;
  setAddNewRelationModal?: React.Dispatch<React.SetStateAction<boolean>>;
  relationshipTypeId?: number;
  setIsAddEditRelationship?: React.Dispatch<React.SetStateAction<boolean>>;
  isAddEditRelationship?: boolean;
  setAddRelationSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
  mobileNumber: string;
  isdCode: string;
  isReverseRelationshipSelected?: boolean;
}

export interface DeleteItemFromTableProps {
  deleteModalOpen: boolean;
  setDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  rowDataForUnlink?: patientRelationshipType;
  patientId?: string;
  setPatientId?: React.Dispatch<React.SetStateAction<string>>;
  isAddEditRelationship?: boolean;
  setIsAddEditRelationship?: React.Dispatch<React.SetStateAction<boolean>>;
  deleteFromTableName?: string;
}

export interface GetQueryParamsType {
  email?: string;
  filters?: string;
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
}

export interface PaperCaptureUploadModalProps {
  setOpenPaperCaptureUploadModal: React.Dispatch<React.SetStateAction<boolean>>;
  headingText: string;
  dragNDropText: string;
  descriptionText?: string;
  sectionHeading?: string;
  patientId: string;
  getPapers?: () => Promise<void>;
  setPaperCaptureUploadModalID?: React.Dispatch<React.SetStateAction<number>>;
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
  insuranceFlow?: boolean;
}

export interface VooToolDataDTO {
  leftOcHt: string | undefined | null;
  rightOcHt: string | undefined | null;
  leftPd: string | undefined | null;
  rightPd: string | undefined | null;
  leftSegHt: string | undefined | null;
  rightSegHt: string | undefined | null;
}
