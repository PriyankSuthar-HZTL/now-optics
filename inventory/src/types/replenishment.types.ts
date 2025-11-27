export interface ReplenishmentTableDTO {
  Id: number;
  LocationName: string;
  StoreNumber: string;
  Status: string;
  Tracking: string;
  ConfirmationNumber: string;
  CreatedOn: string;
  RequestedQuantity: number;
  ReceivedQuantity: number;
  Vendor: string;
  IsHavingVendorRequestPath: boolean;
  IsHavingVendorResponsePath: boolean;
  ReceivedDate: string;
  ShippedQuantity: number;
  D365PurchaseOrderNumber: string;
}

export interface ReplenishmentGridDTO {
  data: {
    Result: {
      Results: ReplenishmentTableDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface HoyaConfigurationDTO {
  Id: number;
  Code: string;
  Description: string;
  HilcoFrequencyHour: number;
  FrequencyEstHour: number;
}

export interface HoyaConfigurationGridDTO {
  data: {
    Result: {
      Results: HoyaConfigurationDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface ReplenishmentDetailAPI {
  Result: ReplenishmentDetailDTO;
  SuccessMessage: string;
}
export interface ReplenishmentDetailDTO {
  ConfirmationNumber: string;
  StoreNumber: string;
  RequestedQuantity: number;
  Status: string;
  CreatedOn: string;
  ShippedQuantity: number;
  Tracking: string;
  ReceivedBy: number;
  ReceivedQuantity: number;
  BackOrderQuantity: number;
  ReceivedDate: string;
  StoreName: string;
  D365PurchaseOrderNumber: string;
  Remark: string | null;
  VendorCode: string;
  DCNumber: string | null;
  LocationName: string;
}

export interface ReplenishmentDetailsTableDTO {
  Id: number;
  LensOrderType: string;
  Item: string;
  Description: string;
  Price: number;
  ConfirmationNumber: string;
  RequestedQuantity: number;
  ShippedQuantity: number;
  BackOrderQuantity: number;
  Tracking: string;
  ReceivedQuantity: number;
  ProductVariantId: number;
  ReceivedDate: string;
}

export interface DropdownDTO {
  Id: number;
  Code: string;
  Description: string;
}
