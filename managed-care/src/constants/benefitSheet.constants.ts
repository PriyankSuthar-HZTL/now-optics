import { BenefitSheetTableHeaderDTO } from "@/types/benefitSheet.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Benefit Summary", href: "/benefit-summary" },
];

export const benefitSheetTableHeader: BenefitSheetTableHeaderDTO[] = [
  {
    label: "Carrier",
    sorting: true,
    dataKey: "InsuranceCarrier",
    type: "string",
    isFilter: true,
  },
  {
    label: "Plan",
    sorting: true,
    dataKey: "InsurancePlan",
    type: "string",
    isFilter: true,
  },
  {
    label: "Is Authorization Required",
    sorting: true,
    dataKey: "IsAuthorizationRequired",
    type: "boolean",
    isFilter: false,
  },
  {
    label: "Action",
    sorting: false,
    type: "string",
    isFilter: false,
    dataKey: "Action",
  },
];

export const benefitSheetFormConstants = {
  PLACEHOLDER: {
    INSURANCE_CARRIER: "Select Insurance Carrier",
    INSURANCE_PLAN: "Select Plan",
    SPECIAL_INSTRUCTIONS: "Enter Special Instructions",
    DESCRIPTION: "Enter Description",
    PATIENT_OUT_OF_POCKET: "BELOW ARE COSTS IF NOT COVERED",
  },
  ERROR: {
    INSURANCE_CARRIER: "Please select Insurance Carrier",
    INSURANCE_PLAN: "Please select Insurance Plan",
    SPECIAL_INSTRUCTIONS: "Please enter Special Instructions",
    DESCRIPTION: "Please enter Description",
    PATIENT_OUT_OF_POCKET: "Please enter Patient Out of Pocket",
    STORE_ID: "Please select Store",
  },
};

export const benefitSheetDetailsConstants = {
  LABEL: {
    PLAN_NAME: "Plan Name",
    INSURANCE_CARRIER: "Carrier",
    DATE_LAST_UPDATED: "Date Last Updated",
    IS_AUTHORIZATION_REQUIRED: "Authorization Required",
    MEMBER_ID: "Member ID",
    GROUP_ID: "Group ID",
    AUTH: "Auth",
  },
};

export const InputFieldCharLimits = {
  SPECIAL_INSTRUCTIONS: 3000,
  DESCRIPTION: 2000,
  PATIENT_OUT_OF_POCKET: 2000,
};

export const DISCLAIMER_MESSAGE =
  "This information is confidential and proprietary to NowOptics and all it’s affiliates. Distribution is strictly prohibited.";
