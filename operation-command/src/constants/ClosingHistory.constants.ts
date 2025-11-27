import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const CLOSING_HISTORY_BREADCRUMB_LINK = [
  { label: "Home", href: "/" },
  { label: "Closing History", href: "operations/closing-history" },
];

export const CLOSING_HISTORY_TABLE_HEADER_CONSTANT: TableHeaderOptions[] = [
  {
    id: "ClosedOn",
    name: "Closed On",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ClosedBy",
    name: "Closed By",
    isSort: false,
    isFilter: true,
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
