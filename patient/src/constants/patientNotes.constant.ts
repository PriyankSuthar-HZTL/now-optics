import { SelectOptions, TableHeaderOptions } from "@/types/BaseInput.types";

export const Patient_NOTES_FILTER_VIEW_TYPE = "PatientNotesFilterViewType";

const requiredMessage = (field: string) => {
  return `Please enter ${field}`;
};

export const PatientTableHeader: TableHeaderOptions[] = [
  { id: "Date", name: "Date", isSort: true, isFilter: false, type: "string" },
  {
    id: "OrderNumber",
    name: "Order Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Category",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Summary",
    name: "Summary",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    id: "CreatedBy",
    name: "Created By",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    id: "ModifiedBy",
    name: "Modified By",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const PatientNoteCommentsHeader: TableHeaderOptions[] = [
  { id: "date", name: "Date" },
  { id: "createdBy", name: "Created By" },
  { id: "comment", name: "Comment" },
];

export const PatientTableColumn = {
  date: "date",
  orderNumber: "orderNumber",
  category: "category",
};

export const AddNewNoteCategory: SelectOptions[] = [
  { value: 6, label: "Call Center" },
  { value: 8, label: "Clinical Team" },
  { value: 13, label: "Discounts/Promo" },
  { value: 5, label: "Lifestyle Needs" },
  { value: 7, label: "Managed Care" },
  { value: 14, label: "Order Update" },
  { value: 15, label: "Operations" },
  { value: 3, label: "RX Update" },
  { value: 4, label: "Sales" },
  { value: 9, label: "Don’t Book Appointment" },
  { value: 10, label: "Inactive Login" },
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

export const NOTES_ERROR_MESSAGE = {
  NOTES_REQUIRED: requiredMessage("notes"),
  CATEGORY_REQUIRED: "Please select category",
};
