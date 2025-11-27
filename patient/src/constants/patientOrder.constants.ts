import { TableHeaderOptions } from "@/types/BaseInput.types";

export const OrderGroupCol: TableHeaderOptions[] = [
  {
    id: "OrderGroupId",
    name: "Group ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  { id: "ProcessedDate", name: "Date", isSort: true },
  {
    id: "StoreNumber",
    name: "Store",
    isSort: true,
    isFilter: true,
  },
  { id: "OrderType", name: "Order Type", isSort: false },
  { id: "OrderStatus", name: "Order Status", isSort: true, isFilter: true },
  { id: "Payment", name: "Payment", isSort: true, isFilter: true },
  {
    id: "TotalAmount",
    name: "Total Amount",
    isSort: true,
  },
  {
    id: "PaidAmount",
    name: "Paid/Adjustment",
    isSort: true,
  },
  {
    id: "RefundAmount",
    name: "Refund",
    isSort: true,
  },
  { id: "action", name: "Action", isSort: false },
];

export const RefundTableCol: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order No",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Product",
    name: "Product",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Quantity",
    name: "Quantity",
    isSort: false,
    isFilter: false,
  },
  {
    id: "action",
    name: "Reason for inventory decision",
    isSort: false,
  },
];

export const ChildOrderGroupRefundGridCol : TableHeaderOptions[] = [
  {
    id: "OrderGroupId",
    name: "Order Group #",
    isSort: false,
    isFilter: false,
    type: "number",
  },
  {
    id: "MaxAllowedFullRefund",
    name: "Refund Amount",
    isSort: false,
    isFilter: false,
    type: "number",
  },
]

export const RefundHistoryCol: TableHeaderOptions[] = [
  {
    id: "Id",
    name: "Id",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "RefundType",
    name: "Refund Type",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "CloverReferenceId",
    name: "Clover Reference Id",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RefundDate",
    name: "Refund Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Refund Amount",
    name: "Amount",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "RefundReason",
    name: "Reason",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "RefundRemark",
    name: "Remark",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const PaymentTableCol: TableHeaderOptions[] = [
  {
    id: "TenderType",
    name: "Tender Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "PaymentDate",
    name: "Payment Date",
    isSort: true,
    isFilter: true,
  },
  {
    id: "CloverReferenceId",
    name: "Clover Reference Id",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PaidAmount",
    name: "Paid Amount",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Remark",
    name: "Remark",
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
  },
];

export const ProductOrderCol: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order ID",
    isSort: true,
    isFilter: true,
    defaultFilterOption: 3
  },
  {
    id: "ProcessedDate",
    name: "Date",
    isSort: true,
  },
  {
    id: "StoreNumber",
    name: "Store",
    isSort: true,
    isFilter: true,
  },
  {
    id: "OrderType",
    name: "Order Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "OrderGroupId",
    name: "Order Group ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "OrderStatus",
    name: "Order Status",
    isSort: true,
    isFilter: true,
  },
  {
    id: "Payment",
    name: "Payment",
    isSort: false,
    isFilter: true,
  },
  { id: "action", name: "Action", isSort: false },
];

export const REFUND_TYPES = {
  FULL_REFUND: 1,
  PARTIAL_REFUND: 2,
  FULL_EXAM_REFUND: 3,
};

export const Exchange_Error = {
  Enter_Exchange_Type: "Please select exchange type",
  Enter_Exchange_Reason: "Please select exchange reason",
};
