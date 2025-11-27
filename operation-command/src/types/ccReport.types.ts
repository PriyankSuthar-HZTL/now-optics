import { BaseApiResponse } from "./packingSlip.types";

export interface ccReportDataDTO {
  Id: number;
  StoreNumber: string;
  OrderGroupId: number;
  OrderCategory: string;
  PatientId: number;
  PatientName: string;
  SaleType: string;
  EmployeeId: number;
  SoldBy: string;
  TenderTypeId: 15;
  TenderType: string;
  PaymentDate: string;
  PaidAmount: number;
  StoreId: number;
}

export interface CCReportParamDTO {
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
  filters?: string;
  fromDate?: string;
  toDate?: string;
}

export type CCReportGridResponse = BaseApiResponse<{
  Results: ccReportDataDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}>;
