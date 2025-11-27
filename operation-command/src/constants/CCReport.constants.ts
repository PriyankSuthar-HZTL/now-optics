
export const CC_REPORT_BREADCRUMB_LINKS = [
  { label: "Home", href: "/" },
  { label: "CC Report", href: "/operations/cc-report" },
];

export const CC_REPORT_TABLE_HEADER = [
  {
    id: "StoreNumber",
    name: "Store Number",
    isFilter: false,
    isSort: false,
    type: "string",
    width: "10%",
  },
  {
    id: "OrderGroupId",
    name: "Order Group Id",
    isFilter: true,
    isSort: true,
    type: "number",
    width: "10%",
  },
  {
    id: "OrderCategory",
    name: "Order Category",
    isFilter: true,
    isSort: true,
    type: "string",
    width: "10%",
  },
  {
    id: "PatientId",
    name: "Patient Id",
    isFilter: true,
    isSort: true,
    type: "number",
    width: "10%",
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isFilter: true,
    isSort: true,
    type: "string",
    width: "10%",
  },
  {
    id: "SoldBy",
    name: "Sold By",
    isFilter: true,
    isSort: true,
    type: "string",
    width: "10%",
  },
  {
    id: "TenderType",
    name: "Tender Type",
    isFilter: true,
    isSort: true,
    type: "string",
    width: "10%",
  },
  {
    id: "PaidAmount",
    name: "Paid Amount",
    isFilter: false,
    isSort: true,
    type: "number",
    width: "17%",
  },
];

export const CC_REPORT_PARENT_TABLE_HEADER = [
  {
    id: "PaymentDate",
    name: "Payment Date",
    isFilter: false,
    isSort: false,
    type: "date",
    width: "80%",
  },
  {
    id: "TotalAmount",
    name: "Total Amount Calculated",
    isFilter: false,
    isSort: false,
    type: "number",
    width: "20%",
  },
];

export const CCReportExcelConstants = {
  ERROR: {
    DATA_LIMIT_EXCEEDED:
      "Exceeded the maximum number of data limit to export the data",
  },
  SUCCESS: {
    EXPORT_SUCCESS: "File exported successfully",
  },
  MAX_DATA_LIMIT: 1500,
  FILE_NAME: "CCReport.xlsx",
  SHEET_NAME: "CC Report",
};
