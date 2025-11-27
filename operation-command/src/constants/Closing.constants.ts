import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const CLOSING_BREADCRUMB_LINK = [
  { label: "Home", href: "/" },
  { label: "Closing", href: "/operations/closing" },
];

export const CLOSING_TABLE_HEADER_CONSTANT: TableHeaderOptions[] = [
  {
    id: "TenderType",
    name: "Tender Type",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "PaidAmount",
    name: "Payment",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "RefundAmount",
    name: "Refund",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "CalculatedAmount",
    name: "Total Recorded",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ActualAmount",
    name: "Terminal Collected",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Variance",
    name: "Variance",
    isSort: true,
    isFilter: false,
    type: "string",
  },
];

export const PAYMENT_TABLE_HEADER_CONSTANT: TableHeaderOptions[] = [
  {
    id: "OrderGroupId",
    name: "ID",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "PatientId",
    name: "Patient ID",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "ReceiptNumber",
    name: "Receipt Number",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "SaleType",
    name: "Sale Type",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "PaidAmount",
    name: "Paid Amount",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const TRANSACTION_TABLE_HEADER_CONSTANT: TableHeaderOptions[] = [
  {
    id: "Tender Type",
    name: "Tender Type",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "OrderId",
    name: "Order Id",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Date",
    name: "Date",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "TransactionId",
    name: "Transaction Id",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Amount",
    name: "Amount",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];
