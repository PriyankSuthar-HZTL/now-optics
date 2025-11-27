import { SelectOptions } from "../types/BaseInput.types";
import { TableHeaderOptions } from "@/types/BaseInput.types";

const requiredMessage = (field: string) => {
  return `Please enter ${field}`;
};

export const PatientTableHeader: TableHeaderOptions[] = [
  {
    id: "Category",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SubCategory",
    name: "Sub-Category",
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
  {
    id: "OrderGroupId",
    name: "Order Group",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "OrderCartGroupId",
    name: "Order Cart Group",
    isSort: false,
    isFilter: true,
    type: "number",
  },
  {
    id: "UploadedOn",
    name: "Uploaded On",
    isSort: true,
    isFilter: false,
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

export const CategoryOptions: SelectOptions[] = [
  { label: "Insurance", value: "Insurance" },
];

export const SubcategoryOptions: SelectOptions[] = [
  { label: "Insurance Card", value: "Insurance card" },
];

export const PAPER_CAPTURE_ERROR_MESSAGE = {
  CATEGORY_REQUIRED: requiredMessage("category"),
  SUB_CATEGORY_REQUIRED: requiredMessage("sub category"),
  REMARK_REQUIRED: requiredMessage("remark"),
};
