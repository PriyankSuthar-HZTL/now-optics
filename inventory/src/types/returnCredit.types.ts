import { BaseApiResponse } from "@root/host/src/types/intakeApi.types";

export type ReturnToCreditGridResult = {
  Results: {
    Id: number;
    StoreNumber: string;
    Date: string;
    ShippedDate: string | null;
    Tracking: string | null;
    Quantity: number;
    RmaStatus: string;
    RmaNumber: string;
    ReturnStatus: string;
  }[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type ReturnToCreditGridResponse = BaseApiResponse<ReturnToCreditGridResult>;
