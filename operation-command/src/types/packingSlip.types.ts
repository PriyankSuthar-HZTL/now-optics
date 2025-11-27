import { AxiosError, AxiosRequestConfig } from "axios";
import dayjs, { Dayjs } from "dayjs";
import { ReactElement } from "react";
import { BaseInputTypes } from "./baseInput.types";

export type useApiTypes<_TResponse, TRequest> = {
  config?: AxiosRequestConfig;
  url: string;
  method: "get" | "post" | "put" | "delete";
  body?: TRequest;
  skip?: boolean;
  onError?: (error: AxiosError) => void;
  onSuccess?: (data: _TResponse) => void;
  mappingFunction?: (data: _TResponse) => _TResponse;
};

export type TabPanelProps = {
  children?: React.ReactNode;
  index: number;
  value: number;
};

export type ColumnProps<T> = {
  id: keyof T | "action";
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string | number | null;
  render?: (column: ColumnProps<T>, item: T) => ReactElement;
};

export type TableProps<T> = {
  columns: Array<ColumnProps<T>>;
  data?: T[];
  handleRequestSort: (property: any) => void;
  isPaginated: boolean;
  rowsPerPageChange?: (rowsPerPage: number) => void;
  rowsPerPage?: number;
  setRowsPerPage?: Function;
  page?: number;
  setPage?: React.Dispatch<React.SetStateAction<number>>;
  dataCount: number;
  filters: string;
  setFilters: React.Dispatch<React.SetStateAction<string>>;
  order?: "desc" | "asc";
  orderBy?: string;
  loading?: boolean;
};

export type ActivePackingSlipType = {
  slipNumber: number;
  numberOfOrders: number;
  createdOn: string;
};

export type PackingSlipHistoryType = {
  slipNumber: number;
  numberOfOrders: number;
  createdOn: string;
  shippedBy: string;
  shippedOn: string;
  courierServiceProvider: string;
  trackNumber: string;
  cdcRemarks: string;
};

export type PackingSlipDetailType = {
  orderNumber: number;
  dataSource: string;
  frame: string;
  pofpsf: string;
  orderScanned: boolean;
  frameScanned: boolean;
};

export interface DateInputProps
  extends Omit<BaseInputTypes, "onChange" | "value"> {
  disablePast?: boolean;
  disableFuture?: boolean;
  onChange?: (value: dayjs.Dayjs | null) => void;
  fullWidth?: boolean;
  readOnly?: boolean;
  value?: Dayjs | null;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  disabledKeyboard?: boolean;
  hideErrorIcon?: boolean;
}

export type BaseApiResponse<T> = {
  Error: {
    Description: string;
    Code: string;
    Message: string;
    ResolvingHelpText: string;
  } | null;
  Result: T;
  SuccessMessage: string;
};

export type BaseErrorType = {
  Error: {
    Description: string;
    Code: string;
    Message: string;
    ResolvingHelpText: string;
  } | null;
};

export type FetchPackingSlipGridForDCRequest = {
  pageSize: number;
  sortDescending: boolean;
  sortField: FetchPackingSlipGridForDCSortFields;
  pageNumber: number;
  filters: string;
  status?: "Received" | "Shipped";
};
export type FetchPackingSlipGridForDCResult = {
  Results: Array<{
    Id: number;
    StoreId: number;
    StoreNumber: string;
    CourierServiceProviderId: number;
    TrackingNumber: string;
    DoesContainPof: boolean;
    StoreRemark: string;
    CdcRemark?: string;
    Status: string;
    ShippedDate?: string;
    ShippedBy?: number;
    ReceivedDate?: string;
    CreatedOn: string;
    ReceivedBy?: number;
    NumberOfOrders: number;
    ShippedByName: string;
    ReceivedByName: string;
    CourierServiceProviderName: string;
    OrderNumber: string;
  }>;
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type FetchPackingSlipGridForDCSortFields =
  keyof FetchPackingSlipGridForDCResult["Results"][0];
export type FetchPackingSlipGridForDCResponse =
  BaseApiResponse<FetchPackingSlipGridForDCResult>;

export type FetchPackingSlipGridForStoreRequest = {
  pageSize: number;
  sortDescending: boolean;
  sortField:
    | PackingSlipForStoreSortFields
    | PackingSlipForStoreSortFieldsHistory;
  pageNumber: number;
  filters: string;
  storeId: number;
};
export type FetchPackingSlipGridForStoreResult = {
  Results: Array<{
    Id: number;
    StoreId: number;
    CourierServiceProviderId: number;
    TrackingNumber: string;
    DoesContainPof: boolean;
    StoreRemark: string;
    CdcRemark: string;
    StatusId: number;
    ShippedDate: string;
    ShippedBy: number;
    ReceivedDate: string;
    ReceivedBy: number;
    NumberOfOrders: number;
    ShippedByName: string;
    ReceivedByName: string;
    CourierServiceProviderName: string;
    OrderNumber: any;
    CreatedOn: string;
  }>;
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};
export type FetchPackingSlipGridForStoreResponse =
  BaseApiResponse<FetchPackingSlipGridForStoreResult>;

export type PackingSlipForStoreSortFields = keyof Pick<
  FetchPackingSlipGridForStoreResult["Results"][0],
  "Id" | "NumberOfOrders" | "CreatedOn"
>;

export type PackingSlipForStoreSortFieldsHistory = keyof Pick<
  FetchPackingSlipGridForStoreResult["Results"][0],
  | "Id"
  | "NumberOfOrders"
  | "CreatedOn"
  | "ShippedByName"
  | "ShippedDate"
  | "CourierServiceProviderName"
  | "TrackingNumber"
  | "CdcRemark"
>;

export type SessionContextType = {
  id: string;
  accessToken: string;
  authData: {
    userType: string;
    email: string;
    FirstName: string;
    LastName: string;
    MobileNumber: string;
    PatientId: string;
    StoreId: string;
    nbf: number;
    exp: number;
    iat: number;
  };
};

export type FetchPackingSlipDetailsRequest = {
  pageSize: number;
  sortDescending: boolean;
  sortField: PackingSlipDetailsTableSortFields;
  pageNumber: number;
  filters: string;
};
export type PackingSlipDetailsTableType = {
  Id: number;
  PackingSlipId: number;
  SourceTypeId: number;
  OrderId: number;
  FrameId: number;
  PofId: number;
  IsOrderScannedByStoreUser: boolean;
  IsFrameScannedByStoreUser: boolean;
  ScannedByStoreUserId: number;
  StoreUserScannedOn: string;
  StoreUserRemark: string;
  IsStoreScanComplete: boolean;
  IsOrderScannedByCdcUser: boolean;
  ScannedByCdcUserId: number;
  CdcUserScannedOn: string;
  CdcUserRemark: string;
  IsMarkedDamagedByCdcUser: boolean;
  RemovedReasonId: number;
  IsMarkedWrongFrameByCdcUser: boolean;
  ShouldReturnToStore: boolean;
  RolledOverToNewPackingSlipDetailId: number;
  OrderNumber: string;
  DataSource: string;
  FrameName: string;
};
export type PackingSlipDetailsTableSortFields = keyof Pick<
  PackingSlipDetailsTableType,
  | "Id"
  | "OrderNumber"
  | "DataSource"
  | "PofId"
  | "IsOrderScannedByStoreUser"
  | "IsFrameScannedByStoreUser"
  | "IsOrderScannedByCdcUser"
  | "IsMarkedDamagedByCdcUser"
  | "IsMarkedWrongFrameByCdcUser"
  | "ShouldReturnToStore"
  | "CdcUserRemark"
>;
export type FetchPackingSlipDetailsResult = {
  Id: number;
  StoreId: number;
  CourierServiceProviderId: number;
  TrackingNumber: string;
  DoesContainPof: boolean;
  StoreRemark: string;
  CdcRemark: string;
  StatusId: number;
  ShippedDate: string;
  ShippedBy: number;
  ReceivedDate: string;
  ReceivedBy: number;
  StoreNumber: string;
  Status: string;
  CourierServiceProvider: string;
  ShippedByName: string;
  NumberOfOrders: number;
  PackingSlipDetails: Array<PackingSlipDetailsTableType>;
};
export type FetchPackingSlipDetailsResponse =
  BaseApiResponse<FetchPackingSlipDetailsResult>;

export type ScanNewOrderResult = {
  IsScanned: boolean;
  Message: {
    Description: string;
    Code: string;
    Message: string;
    ResolvingHelpText: string;
  };
  IsNewOrder: boolean;
  IsRemoteEdgeOnly: boolean;
};
export type ScanNewOrderResponse = BaseApiResponse<ScanNewOrderResult>;
export type ScanNewOrderRequest = {
  packingSlipId: number;
  isStore: boolean;
  orderNumber: string;
  NewPackingSlipDetail?: NewPackingSlipDetail;
};

export type NewPackingSlipDetail = {
  orderNumber: string;
  CdcUserRemark: string;
  IsMarkedDamagedByCdcUser: boolean;
  IsMarkedWrongFrameByCdcUser: boolean;
  ShouldReturnToStore?: boolean;
  PackingSlipRemoteEdgeOrderOptionId?: number;
};

export type FormErrorType<T> = Record<
  keyof T,
  { error: boolean; message: string }
>;

export type FormErrorActions<T> =
  | { type: "UPDATE"; key: keyof T; value: { error: boolean; message: string } }
  | { type: "RESET" }
  | { type: "CLEAR"; key: (keyof T)[] };

export type PackingSlipDetailsErrors = {
  scanNumber: string;
  courierServiceProvider: string;
  trackingNumber: string;
};

export type PackingSlipHistoryErrors = {
  search: string;
  scanNumber: string;
};

export type ShipOrderRequest = {
  courierServiceProvideId: number;
  trackingNumber: string;
  packingSlipId: number;
  remark?: string;
};

export type ShipOrderResult = true;
export type ShipOrderResponse = BaseApiResponse<ShipOrderResult>;

export type SavePackingSlipDetailStoreRequest = {
  Id: number;
  IsOrderScannedByStoreUser: boolean;
  IsFrameScannedByStoreUser: boolean;
  StoreUserRemark?: string;
}[];

export type SavePackingSlipDetailStoreResult = {
  ShowWarning: boolean;
};

export type SavePackingSlipDetailStoreResponse =
  BaseApiResponse<SavePackingSlipDetailStoreResult>;

export type GetPackingSlipStatusRequest = {};
export type GetPackingSlipStatusResult = Array<{
  Id: number;
  Description: string;
  Code: string;
}>;
export type GetPackingSlipStatusResponse =
  BaseApiResponse<GetPackingSlipStatusResult>;

export type filterObjType = {
  OrderNumber: string | null;
  Status: string | null;
  CreatedOnFrom: string | null;
  CreatedOnTo: string | null;
  ShippedDateFrom: string | null;
  ShippedDateTo: string | null;
  ReceivedDateTo: string | null;
  ReceivedDateFrom: string | null;
};

export type StoreDetails = {
  Id: number;
  StoreNumber: string;
  WebDescription: string | null;
  BrandName: string;
  AddressLine1: string;
  City: string;
  StateCode: string;
  ZipCode: string;
  PhoneNumber: any[];
  Latitude: string | null;
  Longitude: string | null;
  OpenAt: string | null;
  CloseAt: string | null;
  HasSameDayDelivery: boolean;
  IsOnSiteDoctorAvailable: boolean;
  TimeZone: string;
  IsSpeakSpanish: boolean;
  TimeZoneCode: string;
  LandMarks: string | null;
  RowNum: number;
  TotalCount: number;
  Distance: string;
};

export type FetchPOFOrdersOnHoldSortFields =
  keyof FetchPOFOrdersOnHoldResult["Results"][0];

export type FetchPOFOrdersOnHoldRequest = {
  pageSize: number;
  sortDescending: boolean;
  sortField: FetchPOFOrdersOnHoldSortFields;
  pageNumber: number;
  filters: string;
  storeId: number;
};
export type FetchPOFOrdersOnHoldResult = {
  Results: Array<{
    Id: number;
    OrderNumber: string;
    OrderDate: string;
    PatientId: number;
    PatientName: string;
    Type: string;
    FrameInfo: string;
    HoldDate: string;
  }>;
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type FetchPOFOrdersOnHoldResponse =
  BaseApiResponse<FetchPOFOrdersOnHoldResult>;

export type CDCContextType = {
  isCDCUser: boolean;
};

export type FetchPackingSlipDetailsCDCRequest =
  FetchPackingSlipGridForDCRequest & {
    orderNumber: string;
  };

export type FetchPackingSlipDetailsCDCResult = {
  Results: Array<{
    Id: number;
    StoreId: number;
    CourierServiceProviderId: number;
    TrackingNumber: string;
    DoesContainPof: boolean;
    StoreRemark: string;
    CdcRemark: string;
    Status: string;
    ShippedDate: string;
    ShippedBy: string;
    ReceivedDate: string;
    CreatedOn: string;
    ReceivedBy: string;
    NumberOfOrders: number;
    ShippedByName: string;
    ReceivedByName: string;
    CourierServiceProviderName: string;
    OrderNumber: string;
  }>;
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type FetchPackingSlipDetailsCDCResponse =
  BaseApiResponse<FetchPackingSlipDetailsCDCResult>;

export type FetchPackingSlipDetailsCDCSortFields =
  keyof FetchPackingSlipDetailsCDCResult["Results"][0];

export type SavePackingSlipDetailCDCRequest = {
  Id: number;
  IsOrderScannedByCdcUser: boolean;
  IsMarkedDamagedByCdcUser: boolean;
  IsMarkedWrongFrameByCdcUser: boolean;
  ShouldReturnToStore: boolean;
  CdcUserRemark?: string;
};

export type SavePackingSlipDetailCDCResult = {
  ShowWarning: boolean;
};

export type SavePackingSlipDetailCDCResponse =
  BaseApiResponse<SavePackingSlipDetailCDCResult>;

export type UpdatePOFHoldStatusRequest = {
  pofId: number;
  isHoldPOF: boolean;
  isFromcartScreen: boolean;
  orderId: number;
};

export type UpdatePOFHoldStatusResult = true;

export type UpdatePOFHoldStatusResponse =
  BaseApiResponse<UpdatePOFHoldStatusResult>;

export type AddPackingSlipRemarkRequest = {
  PackingSlipId: number;
  Remark: string;
};

export type AddPackingSlipRemarkResult = {};

export type AddPackingSlipRemarkResponse =
  BaseApiResponse<AddPackingSlipRemarkResult>;

export type ReceivePackingSlipRequest = {
  PackingSlipId: number;
  CdcRemark?: string;
};

export type ReceivePackingSlipResult = {};

export type ReceivePackingSlipResponse =
  BaseApiResponse<ReceivePackingSlipResult>;

export type GetServiceProvidersResult = {
  Id: number;
  Code: string;
  Description: string;
}[];

export type GetServiceProvidersResponse =
  BaseApiResponse<GetServiceProvidersResult>;

export type GetRemoteEdgeOptionsResult = {
  Code: string;
  Description: string;
  Id: number;
}[];

export type GetRemoteEdgeOptionsResponse =
  BaseApiResponse<GetRemoteEdgeOptionsResult>;
