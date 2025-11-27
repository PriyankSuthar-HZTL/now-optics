import { SelectOptions } from "../../../host/src/types/TableFilter.types";
import { InsurancePlansTableHeaderDTO } from "../types/insurancePlans.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Insurance Plans", href: "/" },
];

export const insurancePlansTableHeader: InsurancePlansTableHeaderDTO[] = [
  {
    label: "Description",
    sorting: true,
    dataKey: "Description",
    isFilter: true,
    type: "string",
  },
  {
    label: "Code",
    sorting: true,
    dataKey: "Code",
    isFilter: true,
    type: "string",
  },
  {
    label: "Insurance Carrier",
    sorting: true,
    dataKey: "InsuranceCarrier",
    isFilter: true,
    type: "string",
  },
  {
    label: "Discounted",
    sorting: true,
    dataKey: "IsDiscounted",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Member Id Mask",
    sorting: true,
    dataKey: "MemberIdMask",
    isFilter: true,
    type: "string",
  },
  {
    label: "Group Id Mask",
    sorting: true,
    dataKey: "GroupIdMask",
    isFilter: true,
    type: "string",
  },
  {
    label: "Exam Authorization",
    sorting: true,
    dataKey: "IsExamAuthorizationRequired",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Material Authorization",
    sorting: true,
    dataKey: "IsMaterialAuthorizationRequired",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Group Id Mandatory",
    sorting: true,
    dataKey: "IsGroupIdMandatory",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Employer Name Mandatory",
    sorting: true,
    dataKey: "IsEmployerNameMandatory",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Web Export",
    sorting: true,
    dataKey: "IsWebExport",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Web Name",
    sorting: true,
    dataKey: "WebName",
    isFilter: true,
    type: "string",
  },
  {
    label: "Action",
    sorting: false,
    dataKey: "Action",
    isFilter: false,
    type: "",
  },
];
export const AddNewPlanConstants = {
  ERROR: {
    FORM_VALIDATION_ERROR_MESSAGE:
      "Please fill all the required fields with valid data",
    DESCRIPTION: "Please enter description",
    DESCRIPTION_LENGTH: "Description should not be more than 100 characters",
    CODE: "Please enter code",
    CODE_LENGTH: "Code should not be more than 30 characters",
    WEB_NAME: "Please enter web name",
    WEB_NAME_LENGTH: "Web name should not be more than 100 characters",
    INSURANCE_CARRIER: "Please select insurance carrier",
    INVALID_VALUE: "Please enter valid value",
    MEMBER_ID_MIN_LENGTH: "Pleae enter max length",
    MEMBER_ID_MAX_LENGTH: "Pleae enter min length",
    MEMBER_ID_MASK: "Pleae enter mask",
    GROUP_ID_MIN_LENGTH: "Pleae enter max length",
    GROUP_ID_MAX_LENGTH: "Pleae enter min length",
    GROUP_ID_MASK: "Pleae enter mask",
    PRE_AUTHORIZATION_NUMBER_MIN_LENGTH: "Pleae enter max length",
    PRE_AUTHORIZATION_NUMBER_MAX_LENGTH: "Pleae enter min length",
    PRE_AUTHORIZATION_NUMBER_MASK: "Pleae enter mask",
    COMPANY_CATEGORY: "Please select company category",
    STORE: "Please select store",
    TAX_ENTITY: "Please select tax entity",
    DMA: "Please select DMA",
    AVAILABILITY: "Please select at least one availability",
    MASK_FIELD: "All three fields required",
    MIN_LENGTH: "Min length should be greater than 0",
    MAX_LENGTH: "Max length should be greater than 0",
    MIN_COMPARISION: "Min length should be less than or equal to max length",
    MAX_COMPARISION: "Max length should be greater than or equal to min length",
    MASK_LENGTH_MIN:
      "Mask length should be greater than or equal to min length",
    MASK_LENGTH_MAX: "Mask length should be less than or equal to max length",
    DISCOUNT_TYPE_ID: "Please select discount type",
    DISCOUNT_VALUE: "Please enter discount value",
    DISCOUNT_VALUE_MIN: "Discount value should be greater than 0",
    DISCOUNT_VALUE_PERCENTAGE: "Discount value should not be greater than 100",
    PRODUCT_TYPE_ID: "Please select product type",
    PRODUCT_GROUP_ID: "Please select product group",
    MASTER_PRODUCT_ID: "Please select master product",
    ATLEAST_ONE_PRODUCT_FIELD:
      "At least one of Master Product, Product Group, or Product Type is required",
    DUPLICATE_COMB:
      "Duplicate combination of Master Product, Product Group, and Product Type is not allowed",
    IMAGE_URL: "Please enter image url",
  },
  PLACEHOLDER: {
    DESCRIPTION: "Enter Description",
    CODE: "Enter Code",
    WEB_NAME: "Enter web name",
    INSURANCE_CARRIER: "Select Insurance Carrier",
    MEMBER_ID_MIN_LENGTH: "Enter",
    MEMBER_ID_MAX_LENGTH: "Enter",
    MEMBER_ID_MASK: "Enter",
    GROUP_ID_MIN_LENGTH: "Enter",
    GROUP_ID_MAX_LENGTH: "Enter",
    GROUP_ID_MASK: "Enter",
    PRE_AUTHORIZATION_NUMBER_MIN_LENGTH: "Enter",
    PRE_AUTHORIZATION_NUMBER_MAX_LENGTH: "Enter",
    PRE_AUTHORIZATION_NUMBER_MASK: "Enter",
    COMPANY_CATEGORY: "Select Company",
    STORE: "Select Store",
    TAX_ENTITY: "Select Tax Entity",
    DMA: "Select DMA",
    IMAGE_URL: "Enter Image URL",
  },
};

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

export const FormValidationCharLimit = {
  DESCRIPTION: 100,
  CODE: 30,
  WEB_NAME: 100,
};
