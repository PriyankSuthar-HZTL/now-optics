import { TableHeaderOptions } from "@/types/BaseInput.types";

export const ContactClubTableHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
];

export const EyewearProtectionPlanTableHeader = [
  "Warranty",
  "Order",
  "Expires",
];

export const FrameClubTableHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
  "Tsfr To",
  "Tsfr From",
];

export const ReferAFriendTableHeader = [
  "Activity Date",
  "Available",
  "Referred",
];

export const FrameClubTableModalHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
  "Tsfr To",
  "Tsfr From",
  "Expired",
];

export const ContactClubTableModalHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
  "Expired",
];

export const EyeWearProtectionPlanViewHistoryModal = [
  "Activity Date",
  "Warranty",
  "OrderNumber",
  "Expiry Date",
  "Status",
];

export const AddLoyaltyClubHeader = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RetailPrice",
    name: "Retail Price",
    isSort: true,
    isFilter: false,
  },
  { id: "FinalPrice", name: "Final Price", isSort: true, isFilter: false },
];

export const LoyaltyClubOrderHeader = [
  {
    id: "OrderNumber",
    name: "Order ID",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderGroupId",
    name: "Receipt No",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "MaxRetailPrice",
    name: "Max Retail Price",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "OrderType",
    name: "Order Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ProcessedDate",
    name: "Order Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "IsPaymentDue",
    name: "Is Payment Due",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
];

export const PatientCreditTableHeader: TableHeaderOptions[] = [
  {
    id: "Date",
    name: "Date",
    isSort: true,
  },
  { id: "CreatedBy", name: "Created By", isSort: true },
  {
    id: "Amount",
    name: "Amount",
    isSort: true,
  },
  { id: "Remarks", name: "Remark", isSort: true },
  {
    id: "Source",
    name: "Source",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const ERROR_MESSAGE = {
  ORDER_NUMBER: "Please select order number",
  CREDIT_AMOUNT: "Please enter credit amount",
  API_DEFAULT_ERROR_MESSAGE: "An error occurred, Please try again.",
  TRANSFER_QUANTITY: "Please enter transfer quantity",
  TRANSFER_QUANTITY_UPPER_LIMIT:
    "Transfer quantity must be less then equal to available quantity",
  TRANSFER_QUANTITY_LOWER_LIMIT: "Transfer quantity must be greater than zero",
  CREDIT_AMOUNT_LOWER_LIMIT: "Credit amount must be greater than zero",
};

export const InsuranceCardTableHeader = ["Plan", "Last Used"];
