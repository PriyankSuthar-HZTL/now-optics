import React from "react";

export interface ClosingDetailsDTO {
  TenderTypeId: number;
  TenderTypeCode: string;
  TenderType: string;
  PaidAmount: number;
  RefundAmount: number;
  CalculatedAmount: number;
  ActualAmount: number | string;
  Variance: number | string;
  [key: string]: any;
}

export interface ClosingDataDTO {
  StoreId: number;
  ClosingDate: string;
  ClosingNote: string;
  ClosingDetails: ClosingDetailsDTO[];
}

export interface TransactionTableDataDTO {
  TenderType: string;
  OrderId: string;
  PatientName: string;
  Date: string;
  TransactionId: string;
  Amount: number;
}

export interface PaymentsTableDataDTO {
  Id: number;
  OrderGroupId: string;
  PatientName: string;
  PatientId: string;
  ReceiptNumber: string;
  SaleType: string;
  Amount: number;
}

export interface ClosingTablePropsDTO {
  viewMode: boolean;
  store?: string;
  closedBy?: string;
  closingId?: string;
  storeWebDescription?: string;
  closingDate?: string;
  setModal?: React.Dispatch<React.SetStateAction<boolean>>;
}


export interface OperationCommandSearchForm {
  searchTerm: string;
  viewFromDate: string;
  viewToDate: string;
  orderStatusActionValue: string[];
  storeLabActionValue: string;
  pendingStoreLabActionValue: string;
  dateFilterCode: string;
  createdByEmployee: number | undefined;
}
