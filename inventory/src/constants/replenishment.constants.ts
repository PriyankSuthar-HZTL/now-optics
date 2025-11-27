import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const links = [
  { label: "Home", href: "/" },
  {
    label: "Replenishment",
    href: "/operations/inventory-replenishments",
  },
];

export const ReplenishmentTableHeader: TableHeaderOptions[] = [
  { name: "ID", isSort: true, isFilter: true, type: "number", id: "Id" },
  {
    name: "Location",
    isSort: true,
    isFilter: true,
    type: "string",
    id: "LocationName",
  },
  {
    name: "Vendor",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "Vendor",
  },
  {
    name: "Status",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "Status",
  },
  {
    name: "Tracking",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Tracking",
  },
  {
    name: "Confirmation Number",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ConfirmationNumber",
  },
  {
    name: "Ordered On",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "CreatedOn",
  },
  {
    name: "Received Date",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ReceivedDate",
  },
  {
    name: "Ordered Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "RequestedQuantity",
  },
  {
    name: "Shipped Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ShippedQuantity",
  },
  {
    name: "Received Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ReceivedQuantity",
  },
  {
    name: "Purchase Order",
    isSort: false,
    isFilter: true,
    type: "string",
    id: "D365PurchaseOrderNumber",
  },
  {
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Action",
  },
];

export const ReplenishmentTableStoreHeader: TableHeaderOptions[] = [
  { name: "ID", isSort: true, isFilter: true, type: "number", id: "Id" },
  {
    name: "Vendor",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "Vendor",
  },
  {
    name: "Status",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "Status",
  },
  {
    name: "Tracking",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Tracking",
  },
  {
    name: "Confirmation Number",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ConfirmationNumber",
  },
  {
    name: "Ordered On",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "CreatedOn",
  },
  {
    name: "Received Date",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ReceivedDate",
  },
  {
    name: "Ordered Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "RequestedQuantity",
  },
  {
    name: "Shipped Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ShippedQuantity",
  },
  {
    name: "Received Qty",
    isSort: true,
    isFilter: false,
    type: "string",
    id: "ReceivedQuantity",
  },
  {
    name: "Purchase Order",
    isSort: false,
    isFilter: true,
    type: "string",
    id: "D365PurchaseOrderNumber",
  },
  {
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Action",
  },
];

export const HoyaConfigurationTableHeaders = [
  {
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
    id: "Code",
    width: 400,
  },
  {
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
    id: "Description",
    width: 400,
  },
  {
    name: "Hoya Frequency [EST] (Hour)",
    isSort: true,
    isFilter: true,
    type: "int",
    id: "FrequencyEstHour",
    width: 400,
  },
  {
    name: "Hilco Frequency [EST] (Hour)",
    isSort: true,
    isFilter: true,
    type: "int",
    id: "HilcoFrequencyHour",
    width: 400,
  },
  {
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Action",
    width: 200,
  },
];

export const ReplenishmentDetailsTableHeader: TableHeaderOptions[] = [
  {
    name: "Order Id",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "LensOrderType",
  },
  { name: "Item", isSort: true, isFilter: false, type: "string", id: "Item" },
  {
    name: "Description",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Description",
  },
  {
    name: "Confirmation Number",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ConfirmationNumber",
  },
  {
    name: "Requested Qty",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "RequestedQuantity",
  },
  {
    name: "Backorder Qty",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "BackorderQuantity",
  },
  {
    name: "Shipped Qty",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ShippedQuantity",
  },
  {
    name: "Tracking",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "Tracking",
  },
  {
    name: "Recieved Qty",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ReceivedQuantity",
  },
  {
    name: "Received Date",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ReceivedDate",
  },
];

export const LUNA_CODE = "NOWH-000003734";
export const HILCO_CODE = "NOWH-000004979";
export const ON_ORDER_STATUS = "On Order";
export const ORDER_PENDING_STATUS = "Order Pending";
export const SHIPPED_STATUS = "Shipped";
export const ORDER_VALIDATION_STATUS = "Order Validating";
