import { inputFormFields } from "@/types/common.types";
import { StoreHeaderDTO } from "../types/Store.types";

export const StoreDistrictDmaHeader: StoreHeaderDTO[] = [
  {
    id: "description",
    name: "Description",
    isFilter: true,
    isSort: true,
    type: "string"
  },
  {
    id: "districtNumber",
    name: "District Number",
    isFilter: true,
    isSort: true,
    type: "string"
  },
  {
    id: "action",
    name: "Action",
    isFilter: false,
    isSort: false
  },
];

export const districtErrorField = {
  fieldsRequiredError: (keyName: string) => `Please enter ${keyName}`,
  fieldMaxLengthError: (keyName: string, maxLength: number) =>
    `${keyName} should not be more than ${maxLength} characters`
  };

export const allStoreDistrictRequiredFields = [
  "description",
  "districtNumber"
];


export const formFields: inputFormFields[] = [
  {
    label: "Description *",
    id: "description",
    name: "description",
    placeholder: "Description",
    type: "text",
  },
  {
    label: "District Number *",
    id: "districtNumber",
    name: "districtNumber",
    placeholder: "District Number",
    type: "text",
  }
];