import { SelectOptions, TableHeaderOptions } from "@/types/BaseInput.types";

export const CartTableHeader: TableHeaderOptions[] = [
  {
    id: "OrderId",
    name: "Order ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  { id: "store", name: "Store", isSort: true, isFilter: false },
  {
    id: "OrderType",
    name: "Order Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "CreatedOn", name: "Created On", isSort: true, isFilter: false },
  {
    id: "CartStatus",
    name: "Cart Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "BalanceDue", name: "Balance Due", isSort: true, isFilter: false },
  { id: "ShippingMode", name: "Shipping Mode", isSort: true, isFilter: false },
  { id: "Action", name: "Action", isSort: false, isFilter: false },
];

export const StringFilterOperatorOptions: SelectOptions[] = [
  {
    label: "Contains",
    value: "Contains",
  },
  {
    label: "Starts with",
    value: "Starts with",
  },
  {
    label: "Ends with",
    value: "Ends with",
  },
];

export const NumberFilterOperatorOptions: SelectOptions[] = [
  {
    label: "Is equal to",
    value: "Is equal to",
  },
  {
    label: "Is not equal to",
    value: "Is not equal to",
  },
];

export const CART_URL = "/cart";
