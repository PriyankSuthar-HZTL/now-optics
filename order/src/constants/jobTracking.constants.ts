import { TableHeaderOptions } from "@/types/jobTracking.types";
import { BreadcrumbLink } from "@root/host/src/types/Breadcrumb.types";

export const links: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Job Status", href: "/job-tracking/job-status" },
];
export const linksHistory: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Job History", href: "/job-tracking/job-history" },
];

// JobTransfer
export const linksTransfer: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Job Transfer", href: "/job-tracking/job-transfer" },
];
// job transfer history
export const linksTransferHistory: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Job Transfer", href: "/job-tracking/job-transfer" },
  { label: "History", href: "/job-tracking/job-transfer-history" },
];

export const SetupUserConstants = {
  SUCCESS_LICENSE_ADD: "License added successfully",
  SUCCESS_LICENSE_UPDATE: "License updated successfully",
  SUCCESS_PAYINFO_ADD: "Pay Information added successfully",
  SUCCESS_PAYINFO_UPDATE: "Pay Information updated successfully",
  ADD_UPDATE_STATUS: { ADD: "add", UPDATE: "update", EDIT: "edit" },
  ADD_USER: "Add User",
  EDIT_USER: "Edit User",
  UNIQUE_ERROR:
    "Doctor's pay info already exist for same store id, start date and day of weeks",
  PLACEHOLDER: {
    FIRST_NAME: "Enter First Name",
    MIDDLE_NAME: "Enter Middle Name",
    LAST_NAME: "Enter Last Name",
    EMAIL: "Enter Email",
    PAYROLL_ID: "Enter Payroll Id",
    NPI_NUMBER: "Enter NPI Number",
  },
};

export const UpdateStatusConstants = {
  ARCHIVE_USER_TYPE: "Are You Sure You want to activate this user type?",
  ERROR: {
    ORDER_STATUS_ID: "Please select order status",
    STORE_NUMBER: "Please select store number",
    TRAY_NUMBER: "Please select tray number",
    ORDER_NUMBER: "Please select order number",
    REMARK: "Please enter remark",
    ORDER_TRAY_NUMBER: "Please enter order/tray number",
    INVALID_NUMBER:
      "Upto 15 digits are allowed. Please enter valid number. These numbers are not allowed:",
  },
  PLACEHOLDER: {
    ORDER_STATUS_ID: "Select Order Status",
    STORE_NUMBER: "Select Store Number",
    TRAY_NUMBER: "Selected Tray Number",
    ORDER_NUMBER: "Selected Order Number",
    ORDER_TRAY_NUMBER: "Enter Order/Tray Number",
    REMARK: "Enter Remark",
  },
};
export const JobTrasferConstants = {
  PLACEHOLDER: {
    orderStartDate: "Select Order Start Date",
    orderEndDate: "Select Order End Date",
    assignedDC: "Select Assigned DC",
    targetDC: "Select Target DC",
    jobTransferType: "Select Job Transfer Type",
    remark: "Enter Remark",
  },
  ERROR_MESSAGE: {
    orderStartDate: "Please select order start date",
    orderEndDate: "Please select order end date",
    assignedDC: "Please select Assigned DC",
    targetDC: "Please select Target DC",
    jobTransferType: "Please select Job Transfer Type",
  },
};
export const JobHistoryConstant = {
  PLACEHOLDER: {
    TRAY_NUMBER: "Enter Tray Number",
    ORDER_NUMBER: "Enter Order Number",
    PHONE_NUMBER: "Enter Phone Number",
    STORE_NUMBER: "Select Store Number",
    DISTRIBUTION_CENTER: "Select Distribution Center",
    BIN: "Enter Bin",
    PATIENT_ID: "Enter Patient Id",
    PATIENT_NAME: "Enter Patient Name",
    CURRENT_ORDER_STATUS: "Select Current Order Status",
  },
  ERROR_MESSAGE: {
    TRAY_NUMBER: "Please enter tray number",
    INVALID_TRAY_NUMBER: "Please enter valid tray number",
    ORDER_NUMBER: "Please enter order number",
    INVALID_ORDER_NUMBER: "Please enter valid order number",
    PHONE_NUMBER: "Please enter phone number",
    INVALID_PHONE_NUMBER: "Please enter valid phone number",
    STORE_NUMBER: "Please select store number",
    DISTRIBUTION_CENTER: "Please select distribution center",
    BIN: "Please enter bin",
    INVALID_BIN: "Please enter valid bin",
    PATIENT_ID: "Please enter patient id",
    INVALID_PATIENT_ID: "Please enter valid patient id",
    PATIENT_NAME: "Please enter patient name",
    INVALID_PATIENT_NAME: "Please enter valid patient name",
    CURRENT_ORDER_STATUS: "Please select current order status",
    FROM_ORDER_DATE: "Please select from order date",
    INVALID_FROM_ORDER_DATE: "Please select valid order date",
    TO_ORDER_DATE: "Please select to order date",
    INVALID_TO_ORDER_DATE: "Please select valid order date",
    FILL_ATLEAST_ONE: "Please fill atleast one field",
  },
};
export const DummyVerifyOrderTrayNumber = {
  OrderNumbers: [
    {
      OrderNumber: "1231232",
      IsValid: true,
      Reason: null,
    },
    {
      OrderNumber: "2344440",
      IsValid: false,
      Reason: "Order not belongs to store",
    },
    {
      OrderNumber: "3453459",
      IsValid: true,
      Reason: null,
    },
    {
      OrderNumber: "2344449",
      IsValid: false,
      Reason: "Order status is already frame received.",
    },
  ],
  TrayNumbers: [
    {
      TrayNumber: "789789",
      IsValid: true,
      Reason: null,
    },
    {
      TrayNumber: "567567",
      IsValid: false,
      Reason: "Order not belongs to store",
    },
    {
      TrayNumber: "456466",
      IsValid: true,
      Reason: null,
    },
    {
      TrayNumber: "545333",
      IsValid: false,
      Reason: "Order status is already frame received.",
    },
  ],
};

export const UpdateStatusTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ActualInput",
    name: "Actual Input",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "BatchStatus",
    name: "Batch Status",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "OrderStatusUpdateBatchId",
    name: "Batch Id",
    isSort: false,
    isFilter: false,
    type: "number",
  },
  {
    id: "IsProcessed",
    name: "Processed",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsSuccess",
    name: "Success",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "Remark",
    name: "Remark",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ProcessedDateTime",
    name: "Processed Date Time",
    isSort: true,
    isFilter: false,
    type: "string",
  },
];

export const DummyBatchId = "29a6cf26-7275-45e7-bdf7-ce9450332d8b";
export const DummyTableData = {
  PageSize: 5,
  CurrentPage: 1,
  RowCount: 50,
  PageCount: 10,
  Results: [
    {
      Id: 1,
      OrderId: 12,
      OrderNumber: "7575",
      TrayNumber: null,
      OrderStatusCode: "Lens Edged",
      Message: "Order Status Updated Successfully.",
      IsSuccess: true,
      TimeStamp: "2023-09-25T05:45:51.5401436Z",
    },
    {
      Id: 2,
      OrderId: 32,
      OrderNumber: null,
      TrayNumber: "7575",
      OrderStatusCode: "Frame",
      Message: "Order Status Updated Successfully.",
      IsSuccess: false,
      TimeStamp: "2023-09-25T05:45:51.5401683Z",
    },
    {
      Id: 3,
      OrderId: 33,
      OrderNumber: "345474",
      TrayNumber: null,
      OrderStatusCode: "Frame",
      Message: "Order Status Updated Cannot Be Changed.",
      TimeStamp: "0001-01-01T00:00:00",
      IsSuccess: false,
    },
    {
      Id: 4,
      OrderId: 34,
      OrderNumber: "345474",
      TrayNumber: null,
      OrderStatusCode: "Frame",
      Message: "Order Status Updated Cannot Be Changed.",
      TimeStamp: "0001-01-01T00:00:00",
      IsSuccess: false,
    },
    {
      Id: 5,
      OrderId: 35,
      OrderNumber: "345474",
      TrayNumber: null,
      OrderStatusCode: "Frame",
      Message: "Order Status Updated Cannot Be Changed.",
      TimeStamp: "0001-01-01T00:00:00",
      IsSuccess: false,
    },
  ],
};

export const JobHistoryParentTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order #",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "StoreNumber",
    name: "Store #",
    isSort: true,
    isFilter: true,
    type: "string",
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
    id: "AssignedDc",
    name: "DC",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "TrayNumber",
    name: "Tray #",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "OrderDate",
    name: "Order Date Time",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "CurrentOrderStatusTimeStamp",
    name: "Status Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Bin",
    name: "Bin",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FrameSource",
    name: "Frame Source",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CurrentStatus",
    name: "Current Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "LensLabToCDCTrackingNo",
    name: "Lens Lab To CDC Tracking No",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "NonLensLabToCDCTrackingNo",
    name: "Frame/OTC Lab To CDC Tracking No",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CDCOutboundTrackingNo",
    name: "CDC Outbound Tracking No",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const JobTransferTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "StoreNumber",
    name: "Store Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "AssignedDc",
    name: "Assigned DC",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderDate",
    name: "Order Date",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const JobTransferHistoryTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FromDc",
    name: "From DC",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ToDc",
    name: "To DC",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FromStore",
    name: "From Store",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "TransferDate",
    name: "Transfer Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "IsSuccess",
    name: "Is Success",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "ModeOfTransfer",
    name: "Transfer Mode",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "TransferReason",
    name: "Transfer Reason",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Remark",
    name: "Remark",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const OrderStatusHeader: TableHeaderOptions[] = [
  {
    id: "Description",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CreatedOn",
    name: "Created On",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CreatedBy",
    name: "Done By",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const linksPendingShipped: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Pending Shipped", href: "/job-tracking/pending-ship" },
];

export const PendingShippedHeader: TableHeaderOptions[] = [
  {
    id: "store",
    name: "Store",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "complete",
    name: "Complete",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "edgeOnly",
    name: "Edge Only",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "remoteEdge",
    name: "Remote Edge",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const PendingShippedConstants = {
  ERROR: {
    JOB_TYPE: "Please select job type",
  },
  PLACEHOLDER: {
    JOB_TYPE: "Select job type",
  },
};

export const linksPendingTrace: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Pending Trace", href: "/job-tracking/pending-trace" },
];

export const PendingTraceTab = [
  {
    tabLabel: "By SKU",
    tabIndex: 0,
  },
  {
    tabLabel: "By Order",
    tabIndex: 1,
  },
];

export const BySKUTabTableHeader = [
  {
    id: "productId",
    name: "Product Id",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 500,
  },
  {
    id: "SkuCode",
    name: "Sku Code",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 500,
  },
  {
    id: "frameName",
    name: "Frame Name",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "NoOfPendingJobs",
    name: "No Of Pending Jobs",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 500,
  },
  {
    id: "uploadTraceData",
    name: "Upload Trace Data",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 100,
  },
];

export const BySKUNestedTableHeaderConstants = [
  {
    id: "orderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 500,
  },
  {
    id: "orderDate",
    name: "Order Date",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "storeNumber",
    name: "Store Number",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 500,
  },
  {
    id: "patientName",
    name: "Patient Name",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "options",
    name: "Options",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 100,
  },
];

export const ByOrderTableHeaderConstants = [
  {
    id: "orderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 300,
  },
  {
    id: "orderDate",
    name: "Order Date",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "storeNumber",
    name: "Store Number",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 300,
  },
  {
    id: "patient",
    name: "Patient",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "skuCode",
    name: "Sku Code",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "frameName",
    name: "Frame Name",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "isPdf",
    name: "Is PDF",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 300,
  },
  {
    id: "options",
    name: "Options",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 100,
  },
];

export const PendingTraceHeaders = [
  BySKUTabTableHeader,
  ByOrderTableHeaderConstants,
];

export const UpdateStatusTableOrderNumberTrayHeader: TableHeaderOptions[] = [
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "TrayNumber",
    name: "Tray Number",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "IsValid",
    name: "IsValid",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Reason",
    name: "Reason",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const EXCEL_EXPORT_MAX_BATCH_SIZE = 1000;
