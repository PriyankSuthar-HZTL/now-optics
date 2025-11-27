import type { AxiosError } from "axios";

export interface OrderGroupDataDTO {
  CancellationStatus: string;
  DispenseStatus: string;
  Id: number;
  IsContainsInsuredOrder: boolean;
  IsPaymentDue: boolean;
  OrderGroupId: number;
  OrderStatus: string;
  OrderType: string[];
  PaidAmount: number;
  Payment: string;
  ProcessedDate: string;
  RefundAmount: number;
  StoreNumber: number;
  TotalAmount: number;
}

export interface OrderGroupDTO {
  patientId: string;
  refreshControl: boolean;
  handleRefresh: (func: any) => void;
}

export interface OrderJobSheetProps {
  id: string;
  handleCloseJobSheet: () => void;
  storeNumber: string;
  orderNumber: string;
  orderType: string;
  processedDate: string;
}

export interface SpectacleModalProps {
  handleCloseJobSheet: () => void;
  data: any;
  storeNumber: string;
  orderNumber: string;
  orderType: string;
  processedDate: string;
  showCrossPrint?: boolean;
  IsAllJobSheetView?: boolean;
}

export interface OtcmodalProps {
  handleCloseJobSheet: () => void;
  data: any;
  storeNumber: string;
  orderNumber: string;
  orderType: string;
  processedDate: string;
  showCrossPrint?: boolean;
}

export interface FrameOnlymodalProps {
  handleCloseJobSheet: () => void;
  data: any;
  storeNumber: string;
  orderNumber: string;
  orderType: string;
  processedDate: string;
  showCrossPrint?: boolean;
}

export interface getAllJobSheetDTO {
  OrderGroupId?: number;
  OrderIdCsv?: string;
  OrderNumberCsv?: string;
  TrayNumberCSV?: string;
}

export interface OtcDcAssignedOrder {
  AssignedDc: string;
  ProductName: string;
  ProductNumber: string;
  Quantity: number;
  Source: string;
}

export interface OtcStoreAssignedOrder {
  AssignedStore: string;
  ProductName: string;
  ProductNumber: string;
  Quantity: number;
  Source: string;
}

export interface ExchangeTypeOption {
  Code: string;
  Description: string;
  Id: number;
}

export interface ExchangeReasonOption {
  Code: string;
  Description: string;
  RemakeReasonCategoryId: number;
  RemakeReasonId: number;
  RemakeTypeId: number;
}

export interface ContactRemakeExchangeModalType {
  patientId: string;
  selectedRow: any;
  setShowRemkaeExchangeModal: React.Dispatch<React.SetStateAction<boolean>>;
  setRemakeExchangeModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface AllJobSheetProps {
  data: any;
  setModalOpenClose: React.Dispatch<React.SetStateAction<boolean>>;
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

export type ErrorResponseType = {
  status: number;
  data: BaseApiResponse<null>;
};

export type BaseAxiosErrorType = AxiosError<BaseApiResponse<null>>;

export type GetRefundTypeWithAmountResponse = BaseApiResponse<
  {
    OrderGroupId: number;
    OriginalPaymentTypeId: number;
    RefundTypeId: number;
    RefundDescription: string;
    ApplicableRefundAmount: number;
  }[]
>;

export type ProcessWriteOffRequest = {
  OrderGroupId: number;
  Amount: number;
  Remark: string;
};

export type ProcessWriteOffResult = true;

export type ProcessWriteOffResponse = BaseApiResponse<ProcessWriteOffResult>;

export type OverrideTerminalRequest = {
  OrderGroupId: number;
  OverridePayment: {
    PaymentTypeId: number;
    Amount: number;
    Remark: string;
  };
};

export type OverrideTerminalResult = {
  BalanceDue: number;
  IsPaymentRequired: number;
};

export type OverrideTerminalResponse = BaseApiResponse<OverrideTerminalResult>;

export type GetPaymentByOrderGroupResult = {
  Results: {
    OrderGroupPaymentId: number;
    Id: number;
    PaymentTypeId: number;
    PaymentType: string;
    PaidAmount: number;
    PaymentDate: string;
    Remark: string;
    IsEditAllowed: boolean;
    CloverReferenceId: string | null;
    IsEditAmountAllowed: boolean | null;
    IsEditTenderTypeAllowed: boolean | null;
  }[];
};

export type GetPaymentByOrderGroupResponse =
  BaseApiResponse<GetPaymentByOrderGroupResult>;

export type GetPaymentTypeResult = {
  Id: number;
  Description: string;
}[];

export type GetPaymentTypeResponse = BaseApiResponse<GetPaymentTypeResult>;

export type UpdatePaymentTypeResult = true;

export type UpdatePaymentTypeResponse =
  BaseApiResponse<UpdatePaymentTypeResult>;

export type GetPaymentDetailsResult = {
  TotalRetail: number;
  TotalDiscount: number;
  TotalPromotion: number;
  TotalTax: number;
  TotalCost: number;
  TotalCostCorporate: number;
  TotalCostWholesale: number;
  TotalCopay: number;
  TotalPayment: number;
  TotalRefund: number;
  TotalWriteOff: number;
  NetSales: number;
  IsPaymentDue: boolean;
  IsTaxExempted: boolean;
  Balance: number;
}[];

export type GetPaymentDetailsResponse =
  BaseApiResponse<GetPaymentDetailsResult>;

export type CollectBalanceRequest = {
  OrderGroupId: number;
  StoreId: number;
  IsPreSale: boolean;
};

export type CollectBalanceResult = true;

export type CollectBalanceResponse = BaseApiResponse<CollectBalanceResult>;

export type ProcessRefundRequest = {
  OrderGroupId: number;
  IsFullRefund: boolean;
  IsExamOrderIncluded: boolean;
  RefundReasonId: number;
  Remarks: string;
  RefundTypeAndAmounts: {
    MappingId: number;
    RefundAmount: number;
  }[];
  InventoryDecisions: {
    LineItemId: number;
    InventoryDecisionPerQtys: {
      InventoryDecisionId: number;
      Quantity: number;
    }[];
  }[];
  IsOverrideTerminal: boolean;
  StoreId: number;
};

export type ProcessRefundResult = true;

export type ProcessRefundResponse = BaseApiResponse<ProcessRefundResult>;

export type RefundReasonResult = {
  Id: number;
  Code: string;
  Description: string;
}[];

export type RefundReasonResponse = BaseApiResponse<RefundReasonResult>;

export type RefundDetailsResult = {
  OrderGroupId: number;
  TotalRefund: number;
  TotalPayment: number;
  AvailableRefundAmount: number;
  IsOrderGroupCancelled: boolean;
  MaxAllowedFullRefund: number;
  MaxAllowedPartialRefund: number;
  MaxAllowedExamPlusFullRefund: number;
  IsEditAllowedInFullRefund: boolean;
  AllowedRefundTypes: {
    RefundTypeId: number;
    RefundDescription: string;
    ApplicableRefundAmount: number;
    MappingId: number;
  }[];
  InventoryDecisions: {
    OrderId: number;
    ProductVariantId: number;
    MasterProductId: number;
    ItemNumber: string;
    VariantNumber: string;
    ProductName: string;
    LineItemId: number;
    OrderNumber: string;
    Quantity: number;
    OrderTypeCode: string;
    InventoryDecision: {
      Id: number;
      Description: string;
      Code: string;
    }[];
  }[];
  ExamOrderPurchasePrice: number | null;
  HasExamOrder: boolean;
  IsExamOnlyOrderGroup?: boolean;
  OrderCategoryCode: string;
  HasChildRemakeOrders: boolean;
  ChildOrderGroupRefundDetails?: {
    OrderGroupId: number;
    MaxAllowedFullRefund: number;
  }[];
  EnableRetry?: boolean;
};

export type RefundDetailsResponse = BaseApiResponse<RefundDetailsResult>;

export type GetRefundHistoryRequest = {};

export type GetRefundHistoryResult = {
  Results: {
    Id: number;
    RefundReason: string;
    RefundType: string;
    RefundDate: string;
    RefundAmount: number;
    Remark: string;
    CloverReferenceId: string | null;
  }[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type GetRefundHistoryResponse = BaseApiResponse<GetRefundHistoryResult>;

export type ProcessPaymentResult = boolean;

export type ProcessPaymentResponse = BaseApiResponse<ProcessPaymentResult>;
