import { TableHeaderOptions } from "@root/host/src/types/Header.types";
export const PENDING_WEB_ORDER_BREADCRUMB_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pending Web Order", href: "/orders/pending-web-orders" },
];
export const PENDING_WEB_ORDER_TABLE_HEADER: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "PatientId",
    name: "Patient Id",
    isFilter: true,
    isSort: false,
    type: "number",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "PaidAmount",
    name: "Paid/Adjusment (s)",
    isFilter: false,
    isSort: false,
    type: "string",
  },
  {
    id: "CreatedOn",
    name: "Created On",
    isFilter: false,
    isSort: false,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isFilter: false,
    isSort: false,
    type: "string",
  },
];

export const ONLINE_RX_STATUS_CODE = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
};
