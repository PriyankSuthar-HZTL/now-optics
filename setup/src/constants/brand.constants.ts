import { StoreHeaderDTO } from "@/types/Store.types";
import { inputFormFields } from "@/types/common.types";

export const brandHeader: StoreHeaderDTO[] = [
  {
    name: "Description",
    id: "Description",
    isFilter: true,
    isSort: true,
    type: "string",
  },
  {
    name: "Code",
    id: "Code",
    isFilter: true,
    isSort: true,
    type: "string",
  },
  {
    name: "Logo Path",
    id: "LogoPath",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    name: "Email",
    id: "EmailId",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    name: "Action",
    id: "Action",
    isFilter: false,
    isSort: false,
    type: "string",
  },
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
    label: "Code *",
    id: "code",
    name: "code",
    placeholder: "Code",
    type: "text",
  },
  {
    label: "Logo Path *",
    id: "logoPath",
    name: "logoPath",
    placeholder: "Logo Path",
    type: "text",
  },
  {
    label: "Small Logo Path *",
    id: "smallLogoPath",
    name: "smallLogoPath",
    placeholder: "Small Logo Path",
    type: "text",
  },
  {
    label: "Email *",
    id: "email",
    name: "email",
    placeholder: "Email",
    type: "email",
  },
  {
    label: "Email Username *",
    id: "emailUsername",
    name: "emailUsername",
    placeholder: "Email Username",
    type: "string",
  },
  {
    label: "Website URL",
    id: "websiteUrl",
    name: "websiteUrl",
    placeholder: "Website URL",
    type: "text",
  },
  {
    label: "Facebook URL",
    id: "facebookUrl",
    name: "facebookUrl",
    placeholder: "Facebook URL",
    type: "text",
  },
  {
    label: "Instagram URL",
    id: "instagramUrl",
    name: "instagramUrl",
    placeholder: "Instagram URL",
    type: "text",
  },
  {
    label: "Youtube URL",
    id: "youtubeUrl",
    name: "youtubeUrl",
    placeholder: "Youtube URL",
    type: "text",
  },
  {
    label: "Receipt Header URL",
    id: "receiptHeaderUrl",
    name: "receiptHeaderUrl",
    placeholder: "Receipt Header URL",
    type: "text",
  },
  {
    label: "Receipt Footer URL",
    id: "receiptFooterUrl",
    name: "receiptFooterUrl",
    placeholder: "Receipt Footer URL",
    type: "text",
  },
];

export const brandErrorField = {
  fieldsRequiredError: (keyName: string) => `Please enter ${keyName}`,
  fieldMaxLengthError: (keyName: string, maxLength: number) =>
    `${keyName} should not be more than ${maxLength} characters`,
  fieldsUrlError: (keyName: string) => `${keyName} is not valid`,
  passwordLengthError: "Password should be equal or more than 6 characters",
  descriptionOnlyAlphabetsError: "Description should contain only alphabets",
  codeOnlyAlphabetsError: "Code should contain only alphabets",
};

export const allRequiredFields = [
  "description",
  "code",
  "logoPath",
  "smallLogoPath",
  "email",
  "emailUsername",
];
