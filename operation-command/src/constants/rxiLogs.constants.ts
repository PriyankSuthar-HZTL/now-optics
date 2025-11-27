export const RXI_BREADCRUMB = [
  { label: "Home", href: "/" },
  {
    label: "Operation Command Center",
    href: "/operations/operation-command-center",
  },
  {
    label: "RXI Logs",
    href: "/operations/operation-command-center/rxiLogs",
  },
];

export const RXI_FROM_JOB_HISTORY_BREADCRUMB = [
  { label: "Home", href: "/" },
  {
    label: "Job History",
    href: "/job-tracking/job-status-history",
  },
  {
    label: "RXI Logs",
    href: "/operations/operation-command-center/rxiLogs",
  },
];
export const RXILogsHeader = [
  {
    id: "OrderNumber",
    name: "Order #",
    isSort: false,
    isFilter: true,
    type: "string",
    width: "7%",
    defaultFilterOption: 3
  },
  {
    id: "ProcessRxidate",
    name: "Process RXI Date (EST)",
    isSort: true,
    isFilter: false,
    type: "string",
    width: "14%",
  },
  {
    id: "LocationName",
    name: "Location",
    isSort: false,
    isFilter: true,
    type: "string",
    width: "8%",
  },
  {
    id: "IsPofHold",
    name: "Is Pof Hold",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: "5%",
  },
  {
    id: "IsTraceDataPending",
    name: "Is Frame Trace Pending",
    isSort: false,
    isFilter: false,
    type: "string",
    width: "5%",
  },
  {
    id: "SendRxiactualDate",
    name: "Send RXI Actual Date (EST)",
    isSort: true,
    isFilter: false,
    type: "string",
    width: "14%",
  },
  {
    id: "SendRxiapproxDate",
    name: "Send RXI Approx Date (EST)",
    isSort: true,
    isFilter: false,
    type: "string",
    width: "14%",
  },
  {
    id: "CreatedByStoreNumber",
    name: "Store Number",
    isSort: true,
    isFilter: true,
    type: "string",
    width: "3%",
  },
  {
    id: "CurrentOrderStatus",
    name: "Current Order Status",
    isSort: false,
    isFilter: true,
    type: "string",
    width: "12%",
  },
  {
    id: "Remark",
    name: "Remark",
    isSort: false,
    isFilter: true,
    type: "string",
    width: "11%",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: "9%",
  },
];

export const RXI_SUCCESS_MESSAGE = {
  RXI_ADD_NEW_ORDER_SUCCESS: "RXI Log Added Successfully",
};
