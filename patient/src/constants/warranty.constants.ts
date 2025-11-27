import { TableHeaderOptions } from "@/types/BaseInput.types";

export const WarrantyConstants = {
  PLACEHOLDER: {
    BARCODE: "Enter Barcode",
  },
  ItemNumberPOF: "POF",
  ItemNumberPSF: "PSF",
};

export const productSelectionStep2Constants = {
  PLACEHOLDER: {
    BARCODE: "Enter Barcode",
  },
};

export const WarrantyOrderStep3TableHeader: TableHeaderOptions[] = [
  {
    id: "CreationDate",
    name: "Creation Date",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RXType",
    name: "RX Type",
    isSort: true,
    isFilter: false,
    type: "string",
  },
];
export const MENU_TYPE = {
  WARRANTY: "warranty_order",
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
