export interface PendingCartDataDTO {
  PatientName: string;
  OrderTypes: string;
  OrderCategory: string;
  Id: number;
  StoreId: number;
  PatientId: number;
  Status: string;
  ShippingMode: string;
  OrderTypeCsv: string;
  Total: number;
  IsInsuranceApplied: boolean;
  CreatedOn: string;
  CreatedOnUtc: string;
  StoreNumber: string;
  IsContainsMrsOrder: boolean;
  IsAllowedToDelete: boolean;
}
