import { TableHeaderOptions } from "@root/patient/src/types/BaseInput.types";

export const RemakeExchangeConstants = {
  PLACEHOLDER: {
    BARCODE: "Enter Barcode",
    DESCRIPTION: "Enter Description",
    SELECT_CATEGORY: "Select Category",
    SELECT_BRAND: "Select Brand",
  },
  ItemNumberPOF: "POF",
  ItemNumberPSF: "PSF",
};

export const productSelectionStep2Constants = {
  PLACEHOLDER: {
    BARCODE: "Enter Barcode",
  },
};
export const RemakeExchangeStep2TableHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Color",
    name: "Color",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "FrameType",
    name: "Frame Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Material",
    name: "Material",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "RetailPrice",
    name: "Retail Price",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "FinalPrice",
    name: "Final Price",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];
export const RemakeExchangeStep3TableHeader: TableHeaderOptions[] = [
  {
    id: "Date",
    name: "Creation Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "SourceType",
    name: "Source Type",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: true,
    isFilter: false,
    type: "",
  },
];
export const MENU_TYPE = {
  REMAKE_EXCHANGE: "remake_exchange",
};

export const FrameSelectionTableHeader: TableHeaderOptions[] = [
  {
    id: "productName",
    name: "Product Name",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "price",
    name: "Price",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const UpHoldTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderDate",
    name: "Order Date",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PatientID",
    name: "Patient ID",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Type",
    name: "Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FrameInfo",
    name: "Frame Info",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "HoldDate",
    name: "Hold Date",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];
