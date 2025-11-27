import { Dayjs } from "dayjs";

export interface AddNewPostPaymentFormDTO {
  patientClaimId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  patientId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  patientName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  orderNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  orderGroup: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  dateOfService: {
    value: Dayjs;
    error: boolean;
    errorMessage: string;
  };
  insuranceCarrier: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  checkNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  checkDate: {
    value: Dayjs;
    error: boolean;
    errorMessage: string;
  };
  cptCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  insurancePayment: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  patientResponsibility: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  companyCategory: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  postedDate: {
    value: Dayjs;
    error: boolean;
    errorMessage: string;
  };
  batchNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  source: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  adjustmentReason: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  userName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  storeNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface AddNewPostPaymentFormSelectOptionDTO {
  value: string;
  label: string;
}

export interface AddNewPostPaymentFormSelectOptionsDTO {
  cptCode: AddNewPostPaymentFormSelectOptionDTO[];
  companyCategory: AddNewPostPaymentFormSelectOptionDTO[];
  source: AddNewPostPaymentFormSelectOptionDTO[];
  adjustmentReason: AddNewPostPaymentFormSelectOptionDTO[];
  storeNumber: AddNewPostPaymentFormSelectOptionDTO[];
}

export interface PostPaymentDataDTO {
  orderNumber: string;
  orderGroupNumber: string;
  orderDate: string;
  checkDate: string;
  claim: string;
  postedOn: string;
  store: string;
  insurancePayment: number;
  insuranceCarrier: string;
  patientName: string;
  patientId: string;
  adjustment: number;
  createdBy: string;
  action: boolean;
}

export interface PostpaymentsTableHeaderDTO {
  label: string;
  sorting: boolean;
}
