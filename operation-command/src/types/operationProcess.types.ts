export interface OperationCommandProximityJobsDTO {
  StoreId: number;
  OrderNumber: string;
  PatientName: string;
  OrderDate: string;
  EstimateDate: string;
}

export interface PhoneNumber {
  PhoneNumber: string;
  Type: string;
}

export type SelectedStoreDTO = {
  AddressLine1: string;
  BrandName: string;
  City: string;
  CloseAt: string | null;
  HasSameDayDelivery: boolean;
  Id: number;
  Latitude: number | null;
  Longitude: number | null;
  OpenAt: string | null;
  PhoneNumber: PhoneNumber[] | null;
  RowNumber?: number | null;
  StateCode: string;
  StoreNumber: string;
  WebDescription: string | null;
  ZipCode: string;
  IsOnSiteDoctorAvailable: boolean;
  Distance?: number | null;
  IsVODispenseApprovalEnabled?: boolean;
  IsVODispenseCamEnabled?: boolean;
};

export type ProximityJobsDTO = {
  StoreId: number;
  EstimatedDate: string;
  Id: number;
  OrderDate: string;
  OrderGroupId: number;
  OrderNumber: string;
  PatientId: number;
  PatientName: string;
};

export type StatusHistoryDTO = {
  CreatedBy: string;
  CreatedOn: string;
  OrderStatusCode: string;
  OrderStatusCodeId: number;
  OrderStatusDescription: string;
  Remarks: null | string;
};

export type DropDownActionDTO = {
  Code: string;
  Description?: string;
  Id: number;
  SequenceNo?: number;
  IsDefault?: boolean
};

export type ProximityActionPayloadDTO = {
  storeId: number;
  orderId: number;
  status: boolean;
};
export interface DamageLensPostDTO {
  orderId: number;
  storeId: number;
  productTypeCode: string;
  breakageReasonId: number | null;
  remarks: string;
  isLeftLensBroken: boolean;
  isRightLensBroken: boolean;
}
export interface JobTracePostDTO {
  mountTypeCode: string;
  orderId: number;
  storeId: number;
  reasonId: number;
  remarks: string;
}
export interface JobTransferPostDTO {
  orderId: number;
  storeId: number;
  remarks: string;
  reasonId: number;
}
export interface TransferProximityStoreDTO {
  storeId: number;
  proximityStoreId: number;
  orderId: number;
}
export interface LensScanDTO {
  orderId: number;
  storeId: number;
  RightOpcOrderLineItemId: number;
  LeftOpcOrderLineItemId: number;
  RightOpcProductVariantId: number;
  LeftOpcProductVariantId: number;
  isLeftLensScanned: boolean;
  isLeftLensCreateSpecialOrder: boolean;
  isRightLensScanned: boolean;
  isRightLensCreateSpecialOrder: boolean;
}

export interface EditMountPayloadDTO {
  storeId: number;
  frameMountId: number;
  orderId: number;
}
export interface ChangeStatusDTO {
  storeId: number;
  orderStatusId: number;
  orderId: number;
  remark: string;
  PaperCaptureId?:string[];
}
export interface AdjustInventoryPayloadDTO {
  storeId: number;
  orderId: number;
  productVariantId: number;
  adjustmentReasonId: number;
  remarks: string;
  quantity: number;
}
interface FrameDetails {
  ItemNumber: string;
  VariantNumber: string;
  Color: string | null;
  FrameCategoryId: number;
  FrameTypeId: number;
  FrameGenderId: number;
  FrameMaterialId: number;
  MasterFrameShapeId: number;
  FrameCategory: string;
  FrameType: string;
  FrameGender: string;
  FrameMaterial: string;
  FrameShape: string;
}

interface SpectacleLensDetails {
  ItemNumber: string;
  LensTypeId: number;
  LensSubTypeId: number | null;
  LensType: string;
  LensSubType: string | null;
  LensMaterialId: string;
  LensMaterial: string;
  IsFinishedLens: boolean;
  LensAddOnsList: string[];
}

export interface OperationProcessType {
  Id: number;
  PatientId: number;
  IsFlagShown: boolean;
  StoreId: number;
  StoreNumber: string;
  OrderGroupId: number;
  OrderNumber: string;
  OrderDate: string;
  PatientName: string;
  StatusName: string | null;
  OrderType: string;
  NowLensSku: string;
  Category: string;
  EmployeeName: string;
  NetSales: number;
  ContactLensDetails: any | null;
  IsPoforder: boolean;
  FrameMountId: number | null;
  IsFrameLensOrder: boolean;
  OrderTypeCode: string;
  IsJobSheetAvailable: boolean;
  ShowScanDamageModal: "SC" | "DM" | null;
  ShowTransferDownloadButton: boolean | null;
  ShowPrintButton: boolean | null;
  ShowTransferJobButton: boolean | null;
  StatusCode: string;
  ShowTransferTraceButton: boolean | null;
  CurrentOrderStatusTimeStamp?: string;
  UpsTrackingURL?: string;
  UpsTrackingURLCreatedOn?: string;
  CurrentOrderStatusCodeId?:number;
  CurrentOrderStatusRemark?:string;
  IsAllowedForRemakeExchange:boolean;
  IsAllowedForWarranty:boolean;
  RxPaperCaptureId:number | null;
  ShippingMode: string;
  OrderServiceTypeId: number | null;
  CurrentOrderStatusSequence: number | null;
  CanBeShippedToStore: boolean;
  CanBeShippedToPatient: boolean;
  IsPaymentDue?: boolean;
}

export interface ModalStoresDTO {
  Id: number;
  StoreName: string;
  FrameQuantity: number;
  RightLensQuantity: number;
  LeftLensQuantity: number;
}

export type LensAndFrameDataDTO = {
  FrameOrderLineItemId: number;
  FrameProductVariantId: number;
  LeftOpcCode: string;
  LeftOpcOrderLineItemId: number;
  LeftOpcProductVariantId: number;
  RightOpcCode: string;
  RightOpcOrderLineItemId: number;
  RightOpcProductVariantId: number;
  SpectacleLensDetails: SpectacleLensDetails | null;
  FrameDetails: FrameDetails | null;
  RightLensQuantity: number;
  LeftLensQuantity: number;
  IsLeftLenScanned: boolean;
  IsRightLenScanned: boolean;
  ProductVariantId: number;
  PatientPrescriptionId?:number;
  OrderLineItems?:Array<{
    ItemNumber:string;
    ProductName:string;
    ProductVariantNumber:string;
  }>
};

export type EditMountDTO = {
  Code: string;
  Description: string;
  Id: number;
  SequenceNo: number | null;
};

export type AdjustmentReasonDTO = {
  AdjustmentId: number;
  AdjustmentReason: string;
};


export interface OCCShippingAddress {
   Id: number;
   FirstName: string;
   LastName: string;
   Email: string;
   ZipCode: string;
   PhoneNumber: string;
   ShippingAddressLine1: string | null;
   ShippingAddressLine2: string | null;
   ShippingAddressLine3: string | null;
   ShippingZipCode: string | null;
   ShippingCounty: string | null;
   ShippingCity: string | null;
   ShippingStateCode: string | null;
   ShippingCountryCode: string | null;
}

export interface OCCShippingAddressForm {
  FirstName: string;
  LastName: string;
  Email: string;
  ZipCode: string;
  PhoneNumber: string;
  ShippingAddressLine1: string | null;
  ShippingAddressLine2: string | null;
  ShippingZipCode: string | null;
  ShippingCounty: string | null;
  ShippingCity: string | null;
  ShippingStateCode: string | null;
  ShippingCountryCode: string | null;
}


export interface ShippingModeChangePayload  {
  ShippingModeId: number;
  ShippingAddress?: {
    ShippingAddressLine1: string | null;
    ShippingAddressLine2: string | null;
    ShippingAddressLine3: string | null;
    ShippingZipCode: string | null;
    ShippingCounty: string | null;
    ShippingCity: string | null;
    ShippingStateCode: string | null;
    ShippingCountryCode: string | null;
  }
}
