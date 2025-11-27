import { Dayjs } from "dayjs";

export interface CheckOrderStatusFormDTO {
  phoneOrder: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  dob: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface OrderStatusDTO {
  Id: number;
  ProductImageUrl: string | null;
  ProductName: string;
  ModelNumber: string;
  OrderNumber: string;
  EstReadyDate: string;
  OrderStatus: string;
  BoxOf: string | null;
  BoxQty: string | null;
  StoreId: number;
  StoreNumber: string;
  StoreName: string;
  OrderCategory: string;
  OrderStatusToolTip: string;
  IsPurchasedOnlineOrAtStore: boolean;
  PurchasedDate: string;
  NumberOfItems: number;
  OrderId: number;
  OrderTypeId: number;
  IsSpeakSpanish: boolean;
  OpenAt: string;
  CloseAt: string;
  Latitude: any;
  Longitude: any;
  PhoneNumber: {
    Type: string;
    PhoneNumber: string;
  }[];
  WebDescription: string;
  WorkingHours?: {
    CloseAt: string;
    Id: number;
    OpenAt: string;
    ScheduleDate: string;
  }[];
  showTimings?: boolean;
  BrandName: string;
  AddressLine1: string;
  City: string;
  StateCode: string;
  ZipCode: string;
}
