import { OperationCommandSearchForm } from "./closing.types";
import {
  DropDownActionDTO,
  OperationProcessType,
} from "./operationProcess.types";

export interface OperationCommandCustomFilterProp {
  pendingStoreLabAction: DropDownActionDTO[];
  orderStatusAction: DropDownActionDTO[];
  storeLabAction: DropDownActionDTO[];
  handleBySearchTerm: (data: string) => void;
  handleSearchTermClear: () => void;
  handleSearch: (data: OperationCommandSearchForm) => void;
  viewFromDate: string;
  viewToDate: string;
  setViewFromDate: (data: string) => void;
  setViewToDate: (data: string) => void;
  selectedOrderStatus: DropDownActionDTO[];
  setSelectedOrderStatus: (data: DropDownActionDTO[]) => void;
  dateFilters: DropDownActionDTO[];
  setShowDateRange: (data: boolean) => void
  showDateRange: boolean;
  isCDCChange: boolean;
}

export interface OperationCommandSubHeaderProp {
  isCDCChange: boolean;
  jobDataCount: number;
  setIncomingProximityModalOpen: (data: boolean) => void;
  isShowRXIBtn: boolean;
  handleFormClear: () => void;
  netSales: string | null;
  setCreatedByEmployee: (data: number) => void
  createdByEmployee?: number;
  handleOCCReset: () => void;
  resetDisable: boolean;
  isNetSales: boolean;
  setIsNetSales: React.Dispatch<React.SetStateAction<boolean>>;
  canViewNetSales: boolean;
}

export type PaymentAndRefundModalDTO = {
  open: boolean;
  id: number;
};

export interface OperationCommandTableProp {
  handleRequestSort: (e: any, id: string) => void;
  orderBy: string;
  order: "asc" | "desc";
  handleFilterClick: (e: any, header: any, index: number, defaultFilterOption?: number) => void;
  gridData: OperationProcessType[];
  setStatusModalOpen: (data: boolean) => void;
  isEditMount: boolean;
  setEditMountModalOpen: (data: boolean) => void;
  setSelectedData: (data: OperationProcessType) => void;
  isJobTraceModal: boolean;
  isJobTransferModal: boolean;
  setJobModalOpen: (data: boolean) => void;
  setTraceModalOpen: (data: boolean) => void;
  isPrint: boolean;
  setSelectedStore: (data: string) => void;
  setOrderNumber: (data: string) => void;
  loading: boolean;
  getLensAndFrameDetails: (data: string) => void;
  setDamageLensModalOpen: (data: boolean) => void;
  setModalOpen: (data: boolean) => void;
  onViewReceipt: (orderGroupId: number, showPrintButton: boolean) => void;
  handlePrintAllJobSheet: (OrderGroupId: number) => void;
  setRefundModal: (data: PaymentAndRefundModalDTO) => void;
  setPaymentsModal: (data: PaymentAndRefundModalDTO) => void;
  setOpenAlert: (data: boolean) => void;
  isRefundPermission: boolean;
  paymentOrderGroup: boolean;
  paymentDetails: boolean;
  canViewReceipt: boolean;
  canPrintReceipt: boolean;
  isAlert: boolean;
  selectedData: OperationProcessType | null;
  setRemakeExchangeModal: (data: boolean) => void;
  setChangeShippingModeModalOpen: (data: boolean) => void;
  handleRXIconClick: (id: string, isEditible: boolean) => void
  canViewRX: boolean;
  handleHistory: () => void;
}


export interface Employee {
  Id: number;
  FirstName: string;
  MiddleName: string;
  LastName: string;
  Email: string;
  IsLocked: string;
  IsPresaleDiscountAllowed: boolean;
  IsAfterSaleDiscountAllowed: boolean;
  UserTypeId: number;
  UserTypeName: string;
  PayrollId: string;
  PatientId: number;
  PatientName: string;
  DefaultStore: string;
  Roles: string;
  RoleFilter: any[];
}
