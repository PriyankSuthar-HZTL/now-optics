import { CptCodeMappingTableHeaderDTO } from "../types/cptCodeMapping.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
];

export const cptCodeMappingTableHeader: CptCodeMappingTableHeaderDTO[] = [
  {
    label: "Carrier",
    sorting: true,
  },
  {
    label: "Plan",
    sorting: true,
  },
  {
    label: "Product Type",
    sorting: true,
  },
  {
    label: "CPT Code",
    sorting: true,
  },
  {
    label: "Billing Cpt Code",
    sorting: true,
  },
  {
    label: "Billing Modifier",
    sorting: true,
  },
  {
    label: "Action",
    sorting: false,
  },
];

export const AddNewCptCodeMappingConstants = {
  ERROR: {
    CARRIER: "Please select carrier",
    PLAN: "Please select plan",
    PRODUCT_TYPE: "Please select product type",
    CPT_CODE: "Please select cpt code",
    BILLING_MODIFIER: "Please select billing modifier",
    ALLOWANCE_TYPE: "Please select allowance type",
    ALLOWANCE: "Please enter allowance",
    ADDITIONAL_ALLOWANCE: "Please enter additional allowance",
    PATIENT_OUT_OF_POCKET: "Please enter patient out of pocket",
    PATIENT_OUT_OF_POCKET_PERCENTAGE:
      "Please enter patient out of pocket percentage",
    INSURANCE_PAYMENT: "Please enter insurance payment",
    INSURANCE_PAYMENT_PERCENTAGE: "Please enter insurance payment percentage",
    CONTRACTUAL_WRITEOFF: "Please enter contractual write off",
    PERCENTAGE_OFF: "Please enter percentage off",
    APPLICABLE_FOR_AND_ABOVE_AGE: "Please enter applicable for and above age",
    CONTACT_LENS_GROUP: "Please select contact lens group",
    NO_OF_CONTACT_LENS_BOXES: "Please enter no of contact lens boxes",
  },
  PLACEHOLDER: {
    CARRIER: "Select Carrier",
    PLAN: "Select Plan",
    PRODUCT_TYPE: "Select Product Type",
    CPT_CODE: "Select CPT Code",
    BILLING_MODIFIER: "Enter Billing Modifier",
    ALLOWANCE_TYPE: "Select Allowance Type",
    CONTACT_LENS_GROUP: "",
  },
};
