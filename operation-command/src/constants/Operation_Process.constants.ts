export const OperationProcessTableHeader = [
  {
    id: "PatientId",
    name: "Patient ID",
    isSort: false,
    isFilter: true,
    type: "number",
    width: 120,
  },
  {
    id: "OrderNumber",
    name: "Order #",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 120,
    defaultFilterOption: 3
  },
  {
    id: "OrderDate",
    name: "Order Date",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 120,
  },
  {
    id: "PatientName",
    name: "Patient Name",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 200,
  },
  {
    id: "StatusName",
    name: "Status",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 160,
  },
  {
    id: "CurrentOrderStatusTimeStamp",
    name: "Status Date",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 160,
  },
  {
    id: "OrderType",
    name: "Order Type",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 124,
  },
  {
    id: "NowLensSku",
    name: "NOW Lens SKU",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 100,
  },
  {
    id: "Category",
    name: "Category",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 120,
  },
  {
    id: "EmployeeName",
    name: "Employee",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 140,
  },
  {
    id: "NetSales",
    name: "Net Sale",
    isSort: false,
    isFilter: true,
    type: "float",
    width: 100,
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 230,
  },
];

export const StoresTableHeader = [
  {
    id: "StoreID",
    name: "Store ID",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 120,
  },
  {
    id: "EmployeeName",
    name: "Name",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 120,
  },
  {
    id: "FrameQuantity",
    name: "Frame Quantity",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 120,
  },
  {
    id: "RightLensQuantity",
    name: "Right Lens Quantity",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 120,
  },
  {
    id: "LeftLensQuantity",
    name: "Left Lens Quantity",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 120,
  },
];

export const ProximityHeader = [
  {
    id: "StoreID",
    name: "Store ID",
    width: 100,
    type: "number",
  },
  {
    id: "OrderNumber",
    name: "Order Number",
    width: 150,
  },
  {
    id: "PatientName",
    name: "Patient Name", 
    width: 200,
  },
  {
    id: "OrderDate",
    name: "Order Date",
    width: 120,
  },
  {
    id: "EstimatedDate",
    name: "Estimated Date",
    width: 120,
  },
  {
    id: "Action",
    name: "Action",
    width: 200,
  },
];

export const StatusHeader = [
  {
    id: "Status",
    name: "Status",
    width: 200,
  },
  {
    id: "DataAndTime",
    name: "Date & Time",
    width: 200,
  },
  {
    id: "UpdatedBy",
    name: "Updated By", 
    width: 200,
  },
  {
    id: "Remark",
    name: "Remark",
    width: 200,
  },
];
