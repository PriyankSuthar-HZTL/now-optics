export interface TenderTypeMockDTO {
  Id: string;
  PaymentTypeId: string;
  BankAccount: string;
  MainAccount: string;
}

export interface TenderTypeTableMockDTO {
  Id: string;
  BankAccount: string;
  MainAccount: string;
  PaymentTypeId: string;
  Description: string;
  TenderType: string;
}

export interface AddNewTenderTypeFormDTO {
  PaymentTypeId: {
    value: string;
    error: boolean;
    errorMessage: string;
  },
  BackAccount: {
    value: string;
    error: boolean;
    errorMessage: string;
  },
  MainAccount: {
    value: string;
    error: boolean;
    errorMessage: string;
  }
}