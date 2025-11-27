import { AutocompleteInputChangeReason } from "@mui/material";
import { Dayjs } from "dayjs";
import { SyntheticEvent } from "react";

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
}
export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
  open?: boolean;
  isTextValueDisabled?: boolean;
}
export interface SingleSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps;
  changeHandler(newValue: ListDataProps, keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
}

export type UpdateStatusFormDTO = {
  orderStatusId: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  storeNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  trayNumbers: {
    value: number[] | [] | string[];
    error: boolean;
    errorMessage: string;
  };
  orderNumbers: {
    value: number[] | [] | string[] | { orderNumber: string; isRetraceRequired: boolean }[];
    error: boolean;
    errorMessage: string;
  };
  remark?: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  shouldRetrace?: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  orderTrayNumber?: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
};

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
  isRetraceRequired?: boolean;
}

export interface AutocompleteCompProps {
  loading: boolean;
  storeInputValue: string;
  store: SelectOption | null;
  gridSize: number;
  handleChangeMultiselectDropDown(
    newValue: SelectOption,
    keyName: string
  ): void;
  handleStoreInputChange(
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ): void;
  options: SelectOption[];
  hasError?: boolean;
  setStore: React.Dispatch<React.SetStateAction<SelectOption | null>>;
}

export interface PostVerifyOrderTrayNumberDTO {
  orderStatusId?: number;
  orderStatusCodeId?: number;
  storeNumber: string;
  trayNumbers: number[] | [] | string[];
  orderNumbers: number[] | [] | string[] | { orderNumber: string; isRetraceRequired: boolean }[];
  remark?: string;
}

export type TableHeaderOptions = {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string | number | null;
};

export interface UserStatusTableHeaderDTO {
  IsSuccess?: boolean;
  Remark?: string;
  OrderId?: number;
  OrderNumber?: string | null;
  ProcessedDateTime?: string | null;
  TrayNumber?: string | null;
  OrderStatusCode?: string | null;
  Id?: number;
  ActualInput?: string | null;
  BatchStatus?: string | null;
  OrderStatusUpdateBatchId?: number;
  IsProcessed?: boolean;
}
export type Order = "asc" | "desc" | null;

export interface HistoryFormDTO {
  orderNumber: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  storeNumber: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  phoneNumber: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  distributionCenter: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  bin: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  patientId: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  currentOrderStatus: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  fromOrderDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  toOrderDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
}
// orderStartDate
// orderEndDate
// AssignedDC
export interface JobTrasferFormDTO {
  orderStartDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  orderEndDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  assignedDC: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface JobTransferFormDTO {
  orderIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  toDcId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  jobTransferTypeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
}
export interface JobHistoryParentTableDTO {
  OrderId: number;
  OrderNumber: string;
  StoreNumber: string;
  PatientId: number;
  PatientName: string;
  AssignedDc: string;
  TrayNumber: string;
  OrderDate: string;
  CurrentOrderStatusTimeStamp: string;
  Bin: string;
  FrameSource: string;
  CurrentStatus: string;
  TrackingInfo: string;
  OrderType: string;
  LensLabToCDCTrackingNo: string;
  NonLensLabToCDCTrackingNo: string;
  CDCOutboundTrackingNo: string;
}

export interface JobTransferTableDTO {
  Id: number;
  OrderNumber: string;
  StoreNumber: string;
  AssignedDc: string;
  OrderDate: string;
  Status: string;
}
export interface JobTransferHistoryTableDTO {
  Id: number;
  OrderNumber: string;
  FromDc: string;
  ToDc: string;
  FromStore: string;
  TransferDate: string;
  IsSuccess: boolean;
  TransferReason: string;
  ModeOfTransfer: string;
  Remark: string;
}
export interface OrderStatusTableDTO {
  Id: number;
  Description: string;
  CreatedBy: string;
  CreatedOn: string;
  OrderStatusCode: string;
}

export interface TableHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
  type: string;
  width: number;
}

export interface TabPanelPropsDTO {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface UpdateStatusTableOrderNumberTrayDTO {
  OrderNumber: string | null;
  TrayNumber: string | null;
  IsValid: boolean | null;
  Reason: string | null;
}


export interface getAllJobSheetDTO {
  OrderGroupId?: number;
  OrderIdCsv?: string;
  OrderNumberCsv?: string;
  TrayNumberCSV?: string;
}