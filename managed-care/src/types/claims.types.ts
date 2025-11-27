import { Dayjs } from "dayjs";

export interface ClaimDataDTO {
  Id: number;
  ClaimNumber: string;
  ClaimStatus: string;
  StoreNumber: string;
  ClaimStatusId: string;
  ClaimDate: string;
  PatientId: string;
  PatientName: string;
  OrderNumber: string;
  OrderDate: string;
  InsuranceCarrier: string;
  Copay: number;
  InsuranceBalance: number;
  Collector: string;
  InsurancePayment: number;
  LastPaymentDate: string;
  TotalWriteOff: number;
  InsuranceResponsibility: number;
  HasHcfa: boolean;
}

export interface ClaimTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
  defaultFilterOption?: number;
}

export interface ClaimsSelectOptionDTO {
  value: string;
  label: string;
}

export interface ClaimsSelectOptionsDTO {
  claims: ClaimsSelectOptionDTO[];
}

export interface ClaimStatusTrackingData {
  Id: number;
  ClaimId: string;
  Status: string;
  CreatedOn: string;
  UpdatedBy: string;
  Remark: string;
}

export interface ClaimStatusTrackingTableHeaderItem {
  label: string;
  sorting: boolean;
  dataKey?: string;
}

export interface ClaimStatusAddRemarkFormDTO {
  newStatus: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface UpdateClaimStatusFormDTO {
  id: number | null;
  statusId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface ClaimStatusAddRemarkFormSelectOptionDTO {
  value: string;
  label: string;
}

export interface ClaimStatusAddRemarkFormSelectOptionsDTO {
  NEW_STATUS: ClaimStatusAddRemarkFormSelectOptionDTO[];
}

export interface ClaimPaymentsClaimHeaderItemDTO {
  label: string;
  valueKey: string;
}

export interface ClaimPaymentsClaimHeaderDataDTO {
  patientClaimId: string;
  insCarrier: string;
  patientName: string;
  location: string;
  preAuth: string;
  orderDate: string;
  claimDate: string;
  batchNo: string;
  copay: number;
  patientPaid: number;
  pos: number;
  provider: string;
  insResp: number;
  insPayment: number;
  adjTotals: number;
  memo: string;
  writeOff: number;
}

export interface ClaimPaymentsACOPITableHeaderDTO {
  label: string;
}

export interface ClaimPaymentsACOPIFormDTO {
  checkNo: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  cptCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  batchNo: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  contractualAdj: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  paymentAmount: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  adjustmentReason: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isCorrection: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
}

export interface ClaimPaymentsACOPIFormSelectOptionDTO {
  value: string;
  label: string;
}

export interface ClaimPaymentsACOPIFormSelectOptionsDTO {
  checkNo: ClaimPaymentsACOPIFormSelectOptionDTO[];
  cptCode: ClaimPaymentsACOPIFormSelectOptionDTO[];
}

export interface ClaimDetailsTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey?: string;
}

export interface ClaimDetailsData {
  Id: number;
  BillingClaimId: number;
  ProductCode: string;
  CptCode: string;
  M1: string;
  M2: string;
  M3: string;
  OrderAmount: number;
  Copay: number;
  InsuranceBalance: number;
}

export interface PaymentDetailsTableHeaderDTO {
  label: string;
}

export interface PaymentDetailsDataDTO {
  date: string;
  insurencePayment: number;
  writeOff: number;
  writeOffReason: string;
  refund: number;
  refundReason: string;
  secondaryDiscount: number;
  contractualAdjustment: number;
  contractualAdjustmentReason: string;
}

export interface ClaimsTableSearchFormData {
  fromDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  toDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface UpdateClaimStatusPayload {
  claimId: number;
  statusId: number;
  remark: string;
  selectedReasonId: number | null;
}

export interface AddClaimStatusTrackingRemarkPayload {
  claimId: number;
  remark: string;
}

export interface ClaimHcfaFormFields {
  label: string;
  dataKey: string;
  inputType: "DATE" | "TEXT" | "NUMBER" | "SELECT";
  minWidth?: number;
}

export interface ClaimHcfaFormData {
  BillingClaimId: number;
  IsPdfGenerated: boolean;
  Box1aInsuredIdNumber: string | null;
  Box2PatientName: string | null;
  Box3PatientDob: string | null;
  Box4InsuredName: string | null;
  Box6PatientRelationToInsured: string | null;
  Box7InsuredAddress: string | null;
  Box11aInsuredDob: string | null;
  Box25FedTaxId: string | null;
  Box19AdditionalClaimInfo: string | null;
  Box23PriorAuthorizationNumber: string | null;
  Box32ServiceFacilityLocName: string | null;
  Box32ServiceFacilityLocAddress: string | null;
  Box32ServiceFacilityLocCityStateZip: string | null;
  Box32aServiceFacilityNpi: string | null;
  Box32bServiceFacilityOtherId: string | null;
  Box33BillingProviderPhoneNo: string | null;
  Box33BillingProviderName: string | null;
  Box33BillingProviderAddress: string | null;
  Box33BillingProviderCityStateZip: string | null;
  Box33aBillingProviderNpi: string | null;
  Box33bBillingProviderOtherId: string | null;
  Box28TotalCharge: number | null;
  Box29AmountPaid: number | null;
  BillingClaimHCFAProcedures: {
    Id: number;
    BillingClaimHCFAId: number;
    Box24aDosFromDate: string | null;
    Box24aDosToDate: string | null;
    Box24aDosFromDateString: string | null;
    Box24aDosToDateString: string | null;
    Box24bPos: string | null;
    Box24cEmg: string | null;
    Box24dCpt: string | null;
    Box24dMod1: string | null;
    Box24dMod2: string | null;
    Box24dMod3: string | null;
    Box24dMod4: string | null;
    Box24eDiagPtr: string | null;
    Box24fCharges: number | null;
    Box24gUnits: string | null;
    Box24hEpsdtFamilyPlan: string | null;
    Box24iRenderingProviderIdQual: string | null;
    Box24jRenderingProviderId: string | null;
    Box24jRenderingProviderNpi: string | null;
    SequenceNumber: number;
  }[];
}
