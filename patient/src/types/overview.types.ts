import { PatientType } from "./demographics.types";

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
  Expired: number;
}

export interface ContactsClubDetailsDTO {
  Id: number;
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  TotalRedeemedCount: number;
  TotalExpiredCount: number;
  Expired: number;
}

export interface ReferAFriendDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  TotalAvailableCount: number;
  ReferredPatientId: number;
  ReferredPatientName: string;
}

export interface EyeWearProtectionPlanDetailsDTO {
  OrderNumber: string;
  Benefit: string;
  ActivityDate: string;
  Available: number;
}

export interface ProductsDTO {
  CreatedOn: string;
  Id: number;
  InStock: boolean;
  IntakeId: number;
  ModelNumber: string;
  PatientId: number;
  Price: number;
  ProductCode: string;
  ProductId: number;
  ProductName: string;
  ProductThumbnailImageUrl: string;
  Sku: string;
  Title: string;
}
export interface PatientAddCreditFormDTO {
  orderNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  creditAmount: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string;
    error: boolean;
  };
}

export interface AddPatientCreditPayloadType {
  PatientId: number;
  OrderNumber: string;
  StoreId: number;
  Remarks: string;
  Amount: number;
}

export interface PatientOrderDataType {
  Id: number;
  Code: string;
  Description: string;
}

export interface TransferClubModalProps {
  getLoyaltyClub: () => void;
  setOpenTransferClubModal: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
}

export interface TransferClubFormPageProps {
  patientDataSelectedForTransfer: PatientType;
  setOpenTransferClubModal: React.Dispatch<React.SetStateAction<boolean>>;
  patientFrameClubDeatils: PatientOverviewFrameClubDetailsDTO | null;
  getLoyaltyClub: () => void;
  patientId: string;
}

export interface AddTransferLoyaltyClubPayloadType {
  PatientLoyaltyClubDetailId: number;
  TransferToPatientId: number;
  Quantity: number;
}

export interface RedemptionRulesDTO {
  Id: number;
  ProductType: string;
  ProductGroup: string;
  OrderType: string;
  DiscountValue: 100;
  DiscountTypeCode: string;
  DiscountType: string;
}

export interface PatientOverviewFrameClubDetailsDTO {
  SpectacleLensAddOn: number;
  SpectacleMaterial: number;
  SpectacleTint: number;
  FrameSpectacle: number;
  SpectacleLens: number;
  SpectacleCoating: number;
  SpectacleService: number;
  AvailableQuantity: number;
  RedemptionRules: RedemptionRulesDTO[];
  Id: number;
}

export interface InsuranceCardDetailsDTO {
  Plan: string;
  Carrier: string;
  LastUsedOn: string;
}
