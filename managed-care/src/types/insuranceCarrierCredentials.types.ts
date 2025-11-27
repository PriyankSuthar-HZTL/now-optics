export interface InsuranceCarrierCredentialsTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
}

export interface InsuranceCarrierCredentialsDataDTO {
  Id: number;
  InsuranceCarrierId: number;
  InsuranceCarrierName: string;
  ExamPassword: string | null;
  StoreId: number;
  StoreName: string;
  ExamUsername: string | null;
  MaterialUsername: string | null;
  MaterialPassword: string | null;
  CredentialType: string;
}

export interface AddNewInsuranceCarrierFormDTO {
  examUserName: {
    value: null | string;
    error: boolean;
    errorMessage: string;
  };
  examPassword: {
    value: null | string;
    error: boolean;
    errorMessage: string;
  };
  materialUserName: {
    value: null | string;
    error: boolean;
    errorMessage: string;
  };
  materialPassword: {
    value: null | string;
    error: boolean;
    errorMessage: string;
  };
  carrier: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  storeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  type: {
    value: number | any;
    error: boolean;
    errorMessage: string;
  };
  isCopyExamToMaterial: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
}

export interface addNewInsurancePayload {
  id?: number;
  insuranceCarrierId: number;
  storeId: number;
  examusername: string | null;
  exampassword: string | null;
  materialusername: string | null;
  materialpassword: string | null;
}
