import { Dayjs } from "dayjs";

export interface CountDetailHeaderDTO {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string;
  width?: number;
}

export interface CountDetailStoreDTO {
  Id: number;
  CycleCountType: string;
  StartDate: string;
  EndDate: string;
  IsPartial: boolean;
  Status: string;
  RequestedStartDate: string;
  RequestedEndDate: string;
}

export interface CountDetailDCDTO {
  Id: number;
  StoreNumber: string;
  StartDate: string;
  CycleCountType: string;
  EndDate: string;
  IsPartial: boolean;
  Status: string;
  RequestedStartDate: string;
  RequestedEndDate: string;
}

export type SelectOptions = {
  value: string | number;
  label: string;
};

export interface SelectOptionDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface CountDetailFormDTO {
  company: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  storeDistrict: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  cycleCountType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  startDate: {
    value: null | Dayjs;
    error: boolean;
    errorMessage: string;
  };
  endDate: {
    value: null | Dayjs;
    error: boolean;
    errorMessage: string;
  };
  storeIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  isPartial: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  additionalDetails: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  category: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  brand: {
    value: number[];
    error: false;
    errorMessage: string;
  };
  gender: { value: number[]; error: boolean; errorMessage: string };
  products: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  maxPrice: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface CountDetailRescheduleFormDTO {
  startDate: {
    value: null | Dayjs;
    error: boolean;
    errorMessage: string;
  };
  endDate: {
    value: null | Dayjs;
    error: boolean;
    errorMessage: string;
  };
}
export interface FormDTO {
  id: number;
  storeId: number[];
  companyCategoryId: number[];
  district: number[];
  startDateTime: string;
  endDateTime: string;
  cycleCountTypeId: number | undefined;
  isPartial: boolean;
  genderIdList: number[];
  categoryIdlist: number[];
  brandIdList: number[];
  maxPrice: number | null;
  masterProductIdList: number[];
}

export interface RescheduleFormDTO {
  id: number;
  startDateTime: string;
  endDateTime: string;
}

export interface StoreDetailDTO {
  Id: number;
  RequestedStartDate: string;
  RequestedEndDate: string;
  ActualStartDate: string;
  ActualEndDate: string;
  UnitsCountBefore: number;
  UnitsCountAfter: number;
  ProductCountBefore: number;
  ProductCountAfter: number;
  Status: string;
  IsPartial: boolean;
  Type: string;
  StoreNumber: string;
  StoreName: string;
  Category: string[];
  Brand: string[];
  Gender: string[];
  MaxPrice: string;
  ProductName: string[];
}
export interface ProductDetailsDTO {
  Brand: string;
  Category: string;
  Color: string;
  Cost: number;
  Gender: string;
  Id: number;
  ProductName: string;
  Retail: number;
  ScanCount: number;
  StockQuantity: number;
  VariantNumber: string;
  TotalScannedBoard: number;
  TotalScannedBackStock: number;
  StoreNumber: string;
}

export interface ScanDTO {
  productVariantNumber: string;
  scanCount: number;
}

export interface FrameScanDTO {
  productVariantNumber: string;
  scanCount: number;
  totalScannedBackStock: number;
  totalScannedBoard: number;
}

export interface CountProductSearch {
  Id: number;
  ProductName: string;
  ProductTypeId: number;
  ItemNumber: string;
}

export interface CountProductSearchDTO {
  data: {
    Result: {
      Data: CountProductSearch[];
    };
  };
}

export interface EditFrameCountPayload {
  CycleCountStoreDetailId: number;
  TotalScannedBoard: number;
  TotalScannedBackStock: number;
  ScanCount: number;
}

export interface EditLensOTCCountPayload {
  CycleCountStoreDetailId: number;
  ScanCount: number;
}

export interface AlertDTO {
  Message: string;
  ProductVariantCode: string;
}
