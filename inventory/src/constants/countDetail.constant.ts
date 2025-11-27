import { CountDetailHeaderDTO, SelectOptionDTO, SelectOptions } from "@/types/countDetail.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Inventory Count", href: "/operations/inventory-count" },
];

export const CountDetailStoreTableHeader: CountDetailHeaderDTO[] = [
  { name: "ID", isSort: true, isFilter: true, id: "Id", type: "number" },
  {
    name: "Product Type",
    isSort: true,
    isFilter: true,
    id: "CycleCountType",
    type: "string",
  },
  {
    name: "Start Date",
    isSort: true,
    isFilter: false,
    id: "RequestedStartDate",
    type: "string",
  },
  {
    name: "End Date",
    isSort: true,
    isFilter: false,
    id: "RequestedEndDate",
    type: "string",
  },
  {
    name: "Count Type",
    isSort: true,
    isFilter: false,
    id: "IsPartial",
    type: "boolean",
  },
  {
    name: "Status",
    isSort: true,
    isFilter: true,
    id: "Status",
    type: "string",
  },
  { name: "Action", isSort: false, isFilter: false, id: "Action" },
];

export const CountDetailDCTableHeader: CountDetailHeaderDTO[] = [
  { name: "Select", isSort: false, isFilter: false, id: "Select", type: "string" },
  { name: "ID", isSort: true, isFilter: true, id: "Id", type: "number" },
  {
    name: "Store Number",
    isSort: true,
    isFilter: true,
    id: "StoreNumber",
    type: "string",
  },
  {
    name: "Product Type",
    isSort: true,
    isFilter: true,
    id: "CycleCountType",
    type: "string",
  },
  {
    name: "Start Date",
    isSort: true,
    isFilter: false,
    id: "RequestedStartDate",
    type: "string",
  },
  {
    name: "End Date",
    isSort: true,
    isFilter: false,
    id: "RequestedEndDate",
    type: "string",
  },
  {
    name: "Count Type",
    isSort: true,
    isFilter: false,
    id: "IsPartial",
    type: "boolean",
  },
  {
    name: "Status",
    isSort: true,
    isFilter: true,
    id: "Status",
    type: "string",
  },
  { name: "Action", isSort: false, isFilter: false, id: "Action" },
];

export const CountDetail = {
  Placeholder: {
    COMPANY: "Select Company",
    STORE: "Select Store",
    STORE_DISTRICT: "Select District",
    CYCLE_COUNT_TYPE: "Select Inventory Count Type",
    ADDITIONAL_DETAILS: "Select Additional Detail",
    CATEGORY: "Select Category",
    BRAND: "Select Brand",
    GENDER: "Select Gender",
  },
  Label: {
    COMPANY: "Company",
    STORE: "Store",
    STORE_DISTRICT: "District",
    CYCLE_COUNT_TYPE: "Inventory Count Type *",
    START_DATE: "Start Date *",
    END_DATE: "End Date *",
    IS_PARTIAL: "Is Partial",
    CATEGORY: "Category",
    BRAND: "Brand",
    GENDER: "Gender",
    EDIT: "Edit",
    SCAN: "Enter SKU Code",
    LENS: "Lens",
    OTC: "OTC",
    FRAME: "Frame",
  },
  ErrorMessages: {
    COMPANY: "Please select at least one of these: Company, Store, District",
    STORE: "Please select at least one of these: Company, Store, District",
    STORE_DISTRICT: "Please select at least one of these: Company, Store, District",
    CYCLE_COUNT_TYPE: "Please select inventory count type",
    START_DATE: "Please select start date",
    END_DATE: "Please select end date",
    START_TIME: "Please select start time",
    END_TIME: "Please select end time",
  },
  ConfirmationMessages: {
    CANCEL: "Are you sure you want to cancel this inventory count?",
    BULK_CANCEL: "Are you sure you want to cancel the selected inventory counts?",
    OVERRIDE: "Are you sure you want to override this inventory count?",
    RESCHEDULE: "Are you sure you want to reschedule this inventory count?",
    IGNORE: "Are you sure you want to ignore this inventory count?",
    SCAN_CLOSE: "Are you sure, You want to leave without saving the data?",
  },
};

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

export const AdditionalDetails: SelectOptionDTO[] = [
  { Id: 2, Code: "brand", Description: "Brand" },
  { Id: 1, Code: "category", Description: "Category" },
  { Id: 3, Code: "gender", Description: "Gender" },
];

export const CommonConstants = {
  FRAME_CODE: "Frame",
  CATEGORY: "category",
  BRAND: "brand",
  GENDER: "gender",
  IN_PROGRESS: "In Progress",
  NEW: "New",
  COMPLETE: "Complete",
  FRAME_BOARD: "Frame Board",
  BACKSTOCK: "Backstock",
  QTY_EXCEED_ERROR:
    "You have scanned 75 frames for this location. Press OK to continue with this location, or close this box and change the location if needed.",
  LENS_CODE: "Lens",
};

export const CycleCountStoreDetailTableHeader: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Color",
    isSort: false,
    isFilter: true,
    id: "Color",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
  },
  {
    name: "Total Scanned Board",
    isSort: false,
    isFilter: true,
    id: "TotalScannedBoard",
    type: "number",
    width: 167,
  },
  {
    name: "Total Scanned Back Stock",
    isSort: false,
    isFilter: true,
    id: "TotalScannedBackStock",
    type: "number",
    width: 167,
  },
  {
    name: "Category",
    isSort: false,
    isFilter: true,
    id: "Category",
    type: "string",
  },
  {
    name: "Brand",
    isSort: false,
    isFilter: true,
    id: "Brand",
    type: "string",
  },
  {
    name: "Gender",
    isSort: false,
    isFilter: true,
    id: "Gender",
    type: "string",
  },
  {
    name: "Price",
    isSort: false,
    isFilter: false,
    id: "Price",
    type: "number",
  },
];

export const StoreDetailDCTableHeaderForOTC: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Color",
    isSort: false,
    isFilter: true,
    id: "Color",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
    width: 167,
  },
  {
    name: "Category",
    isSort: false,
    isFilter: true,
    id: "Category",
    type: "string",
  },
  {
    name: "Price",
    isSort: false,
    isFilter: false,
    id: "Retail",
    type: "number",
  },
];

export const CycleCountStoreDetailDCTableHeader: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Color",
    isSort: false,
    isFilter: true,
    id: "Color",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
  },
  {
    name: "Total Scanned Board",
    isSort: false,
    isFilter: true,
    id: "TotalScannedBoard",
    type: "number",
  },
  {
    name: "Total Scanned Back Stock",
    isSort: false,
    isFilter: true,
    id: "TotalScannedBackStock",
    type: "number",
  },
  {
    name: "Category",
    isSort: false,
    isFilter: true,
    id: "Category",
    type: "string",
  },
  {
    name: "Brand",
    isSort: false,
    isFilter: true,
    id: "Brand",
    type: "string",
  },
  {
    name: "Gender",
    isSort: false,
    isFilter: true,
    id: "Gender",
    type: "string",
  },
  {
    name: "Cost",
    isSort: false,
    isFilter: false,
    id: "Cost",
    type: "number",
  },
  {
    name: "Price",
    isSort: false,
    isFilter: false,
    id: "Retail",
    type: "number",
  },
];

export const StoreDetailTableHeaderForOTC: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Color",
    isSort: false,
    isFilter: true,
    id: "Color",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
  },
  {
    name: "Category",
    isSort: false,
    isFilter: true,
    id: "Category",
    type: "string",
  },
  {
    name: "Cost",
    isSort: false,
    isFilter: false,
    id: "Cost",
    type: "number",
  },
  {
    name: "Price",
    isSort: false,
    isFilter: false,
    id: "Retail",
    type: "number",
  },
];

export const ScanProductTableHeader: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: false,
    id: "ProductCode",
    type: "string",
  },
  {
    name: "Scanned Quantity",
    isSort: false,
    isFilter: false,
    id: "ScannedQuantity",
    type: "number",
  },
];

export const ScanFrameProductTableHeader: CountDetailHeaderDTO[] = [
  {
    name: "Product Code",
    isSort: false,
    isFilter: false,
    id: "ProductCode",
    type: "string",
  },
  {
    name: "In Stock",
    isSort: false,
    isFilter: false,
    id: "InStock",
    type: "string",
  },
  {
    name: "Frame Board Scanned Quantity",
    isSort: false,
    isFilter: false,
    id: "ScannedQuantity",
    type: "number",
  },
  {
    name: "Backstock Scanned Quantity",
    isSort: false,
    isFilter: false,
    id: "ScannedQuantity",
    type: "number",
  },
];

export const StoreDetailTableHeaderForLens: CountDetailHeaderDTO[] = [
  {
    name: "OPC Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
    width: 167,
  },
];

export const DCDetailTableHeaderForLens: CountDetailHeaderDTO[] = [
  {
    name: "OPC Code",
    isSort: false,
    isFilter: true,
    id: "VariantNumber",
    type: "string",
  },
  {
    name: "Product Name",
    isSort: false,
    isFilter: true,
    id: "ProductName",
    type: "string",
  },
  {
    name: "Stock Quantity",
    isSort: false,
    isFilter: true,
    id: "StockQuantity",
    type: "number",
  },
  {
    name: "Scan Count",
    isSort: false,
    isFilter: true,
    id: "ScanCount",
    type: "number",
    width: 167,
  },
  {
    name: "Cost",
    isSort: false,
    isFilter: true,
    id: "Cost",
    type: "number",
  },
];

export const CycleCountStoreGridExcelExportConstants = {
  ERROR: {
    DATA_LIMIT_EXCEEDED: "Exceeded the maximum number of data limit to export the data",
  },
  SUCCESS: {
    EXPORT_SUCCESS: "File exported successfully",
  },
  MAX_DATA_LIMIT: 10000,
  BATCH_SIZE: 1000,
  FILE_NAME: "StoreDetailGrid.xlsx",
  SHEET_NAME: "StoreDetail",
  TOOL_TIP: "Export to Excel",
};
