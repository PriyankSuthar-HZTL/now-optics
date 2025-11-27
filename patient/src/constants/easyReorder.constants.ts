import { TableHeaderOptions } from "@/types/BaseInput.types";

export const easyReorderTableHeaders: TableHeaderOptions[] = [
  {
    id: "Product",
    name: "Product",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Quantity",
    name: "Qty",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Frequency",
    name: "Frequency",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Savings",
    name: "Savings",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Payment",
    name: "Payment",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "NextShip",
    name: "Next Ship",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Status",
    name: "Status",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "",
    name: "Edit",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const productTypeConstants ={
  OTC : "OTC",
  CL : "CL",
}

export const statusConstants = {
  ACTIVE : "Active",
  CANCELLED : "Cancelled",
  EXPIRED : "Expired",
  PAUSED: "Paused",
}

export const EasyReorderClRxHeaders = [
  {
    id: "Select",
    name: "",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Date",
    name: "Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: false,
    isFilter: false,
  },
  {
    id: "SourceType",
    name: "Type",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
  },
];
