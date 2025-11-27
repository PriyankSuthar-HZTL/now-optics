import { AdjustmentsTableHeaderDTO, SelectOptions } from "@/types/adjustmentsStore.types";

export const links = [
  { label: "Home", href: "/" },
  {
    label: "Inventory Adjustment History",
    href: "/operations/inventory-adjustments-history",
  },
];

export const AdjustmentsHistoryTableHeader: AdjustmentsTableHeaderDTO[] = [
  { name: "ID", sorting: true, isFilter: true, type: "number", id: "Id" },
  {
    name: "Store",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "StoreNumber",
  },
  {
    name: "Item",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "ProductCode",
  },
  {
    name: "Product Name",
    sorting: false,
    isFilter: false,
    type: "string",
    id: "ProductName",
  },
  {
    name: "Product Type",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "ProductType",
  },
  {
    name: "Created On",
    sorting: true,
    isFilter: false,
    type: "string",
    id: "CreatedOn",
    width: 170,
  },
  {
    name: "Created By",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "CreatedBy",
  },
  {
    name: "Quantity",
    sorting: true,
    isFilter: true,
    type: "number",
    id: "Quantity",
  },
  {
    name: "Adjustment Reason",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "AdjustmentReason",
  },
  {
    name: "Adjustment Type",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "AdjustmentType",
  },
  {
    name: "Remarks",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "Remarks",
  },
];

export const StringFilterOperatorOptions: SelectOptions[] = [
  { label: "Contains", value: "contain" },
  { label: "Starts with", value: "startswith" },
  { label: "Ends with", value: "endswith" },
];

export const NumberFilterOperatorOptions: SelectOptions[] = [
  { label: "Greater than", value: "gt" },
  { label: "Less than", value: "lt" },
  { label: "Is equal to", value: "eq" },
  { label: "Is not equal to", value: "neq" },
];

export const ADJUSTMENT_MODAL_CONSTANTS = {
  TITLE: "Inventory Adjustment",
  DESCRIPTION: "Product Name",
  CODE: "Code",
  OPC: "OPC",
  DESCRIPTION_CODE_PLACEHOLDER: "Product Name / Code",
  OPC_PLACEHOLDER: "OPC",
  QUANTITY_HEADER: "Store Stock",
  ADJUST_INVENTORY_TITLE: "Adjust Inventory",
  ADJUST_BUTTON: "Adjust",
  PLACEHOLDERS: {
    PRODUCT: "Select Product Type",
    REASON: "Select a Reason",
    DESCRIPTION_CODE: "Product Name / Code",
    OPC: "OPC",
    QUANTITY: "Quantity",
    REMARKS: "Enter Remarks",
  },
  LABELS: {
    SEARCH: "Search By",
    ADJUST_QTY: "Adjust Quantity *",
    REASON: "Reason *",
    REMARK: "Remark",
  },
  PRODUCT_CODES: {
    OTC: "OTC",
    SPECTACLE_LENS: "SL",
  },
};

export const ADJUSTMENT_VALIDATION_ERRORS = {
  REASON_ERROR: "Please select reason",
  STOCK_ERROR: "Please enter valid stock value",
  REMARKS_ERROR: "Please enter remarks",
  ADJ_STOCK_EXCEEDS_QTY_ERROR: "Adjustment quantity cannot exceed stock quantity",
};
