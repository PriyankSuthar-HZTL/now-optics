import { Dayjs } from "dayjs";

export interface RuleDataDTO {
  Id: number;
  Store: string;
  InsuranceCarrier: string;
  ClaimType: string;
  RuleType: string;
  FromDate: string;
  ToDate: string;
  Ein: string;
  Npinumber: string;
}

export interface RuleTableHeader {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
}

export interface RuleFormDTO {
  storeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  insuranceCarrierId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  claimTypeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  ruleTypeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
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
  ein: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  npiNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface RulePayload {
  id?: number;
  storeId: number;
  insuranceCarrierId: number;
  claimTypeId: number;
  billingStoreInsuranceCarrierRuleTypeId: number;
  fromDate: string | null;
  toDate: string | null;
  ein: string;
  npiNumber: string;
}
