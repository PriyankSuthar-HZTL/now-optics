import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const PENDING_CART_BREADCRUMB_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pending Cart", href: "/order/pending-cart" },
];

export const PENDING_CART_TABLE_HEADER: TableHeaderOptions[] = [
  {
    id: "Select",
    name: "Select",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Id",
    name: "Cart Id",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "StoreNumber",
    name: "Store Number",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PatientId",
    name: "Patient Id",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderTypes",
    name: "Order Types",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "OrderCategory",
    name: "Order Category",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Total",
    name: "Balance",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Status",
    name: "Cart Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CreatedOn",
    name: "Date",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "ShippingMode",
    name: "Shipping Mode",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Actions",
    name: "Actions",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const ORDERTYPECODES = {
  Exam: {
    code: "EX",
    Id: "1",
  },
  Spectacle: {
    code: "SP",
    Id: "2",
  },
  Contacts: {
    code: "CL",
    Id: "3",
  },
  Otc: {
    code: "OC",
    Id: "4",
  },
  LoyaltyClub: {
    code: "LC",
    Id: "5",
  },
  Warranty: {
    code: "WR",
    Id: "6",
  },
};
