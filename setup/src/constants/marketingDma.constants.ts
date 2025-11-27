import { inputFormFields } from "@/types/common.types";
import { StoreHeaderDTO } from "../types/Store.types";

export const MarketingDmaHeader: StoreHeaderDTO[] = [
  {
    id: "description",
    name: "Description",
    isFilter: true,
    isSort: true,
    type: "string"
  },
  {
    id: "code",
    name: "Code",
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

export const formFields: inputFormFields[] = [
  {
    label: "Description *",
    id: "description",
    name: "description",
    placeholder: "DMA Description",
    type: "text",
  },
  {
    label: "Code *",
    id: "code",
    name: "code",
    placeholder: "Code",
    type: "text",
  }
];

export const DmaErrorField = {
  fieldsRequiredError: (keyName: string) => `Please enter ${keyName}`,
  fieldMaxLengthError: (keyName: string, maxLength: number) =>
    `${keyName} should not be more than ${maxLength} characters`,
  descriptionOnlyAlphabetsError: "Description should contain only alphabets",
  codeOnlyAlphabetsError: "Code should contain only alphabets"
};

export const allMarketingDmaRequiredFields = [
  "description",
  "code"
];
