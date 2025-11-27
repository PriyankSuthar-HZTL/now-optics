import { TableHeaderOptions } from "@/types/BaseInput.types";

export const IMPORT_BREADCRUMB_LINKS = [
  { label: "Home", href: "/" },
  { label: "Import", href: "/setup/import" },
];

export const importTableHeaderConstants: TableHeaderOptions[] = [
  {
    name: "File Name",
    id: "FileName",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "File Category",
    id: "ImportFileCategory",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "Created On(EST)",
    id: "CreatedOn",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    name: "Import Type",
    id: "ImportType",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "Status",
    id: "ImportStatus",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "Message",
    id: "Message",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "User",
    id: "CreatedBy",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    name: "",
    id: "download",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const importSetupNestedTableHeaderConstants: TableHeaderOptions[] = [
  {
    name: "Sheet Name",
    id: "sheetName",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    name: "Total Rows",
    id: "totalRows",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    name: "Corrupted Rows",
    id: "corruptedRows",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const FILE_CATEGORY_CONSTANT = "Import Setup";
export const IMPORT_STATUS_CONSTANT = "In Progress";
export const IMPORT_STATUS_PENDING = "Pending";
export const IMPORT_STATUS_IN_PROGRESS = "In Progress";
export const UPLOAD_TYPE_CONSTANT = "Upload Import File";
export const DOWNLOAD_IMPORT_FILE_CONSTANT = "Download Layout File";
export const DOWNLOAD_LAYOUT_FILE_PLACEHOLDER = "Select Files";
