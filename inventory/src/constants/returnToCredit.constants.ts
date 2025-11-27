import { AdjustmentsTableHeaderDTO } from "@/types/adjustmentsStore.types";

export const returnToCreditLinks = [
  { label: "Home", href: "/" },
  {
    label: "Return To Credit",
    href: "/operations/return-to-credit",
  },
];

export const ReturnToCreditHeader: AdjustmentsTableHeaderDTO[] = [
  { name: "ID", sorting: true, isFilter: true, type: "number", id: "Id" },
  {
    name: "Store Number",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "StoreNumber",
  },
  {
    name: "Date",
    sorting: true,
    isFilter: false,
    type: "string",
    id: "Date",
  },
  {
    name: "Shipped Date",
    sorting: true,
    isFilter: false,
    type: "string",
    id: "ShippedDate",
  },
  {
    name: "Tracking",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "Tracking",
  },
  {
    name: "Quantity",
    sorting: true,
    isFilter: true,
    type: "number",
    id: "Quantity",
  },
  {
    name: "RMA Status",
    sorting: true,
    isFilter: true,
    type: "string",
    id: "RmaStatus",
  },
  {
    name: "Action",
    sorting: false,
    isFilter: false,
    type: "string",
    id: "Action",
  },
];

export const AddRequestToCreditTableHeaders = [
  {
    name: "Product Name",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "productName",
    width: 400,
  },
  {
    name: "Order Number",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "orderNumber",
    width: 400,
  },
  {
    name: "Qty",
    isSort: false,
    isFilter: false,
    type: "int",
    id: "qty",
    width: 400,
  },
  {
    name: "Actions",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "action",
    width: 400,
  },
];

export const EditRequestToCreditTableHeaders = [
  {
    name: "Product Name",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ProductName",
    width: 400,
  },
  {
    name: "Order Number",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "OrderNumber",
    width: 400,
  },
  {
    name: "Qty",
    isSort: false,
    isFilter: false,
    type: "int",
    id: "Quantity",
    width: 400,
  },
  {
    name: "UPC",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Upc",
    width: 400,
  },
  {
    name: "Return Status",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ReturnStatus",
    width: 400,
  },
];

export const RMA_STATUS = "Draft";
