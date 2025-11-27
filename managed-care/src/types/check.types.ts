import { Dayjs } from "dayjs";
export interface checkDataDTO {
  checkNo: number;
  checkDate: string;
  createdOn: string;
  insCarrier: string;
  paymentType: string;
  checkAmount: string;
  checkBalance: string;
  action: boolean;
}

export interface CheckFormDTO {
  checkNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  checkDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  createdOn: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  insuranceCarrier: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  paymentType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  checkAmount: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  balanceAmount: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  ein: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}
