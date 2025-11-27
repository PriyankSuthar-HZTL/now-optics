import { InsuranceCarrierTableHeaderDTO } from "@/types/insuranceCarriers.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
];

export const EXPIRATION_TYPE_CODE_FOR_CUSTOM_ENTRY = "AllowToSelectDays";

export const insuranceCarriersTableHeader: InsuranceCarrierTableHeaderDTO[] = [
  {
    label: "Code",
    sorting: true,
    dataKey: "Code",
    isFilter: true,
    type: "string",
  },
  {
    label: "Carrier Type",
    sorting: true,
    dataKey: "CarrierType",
    isFilter: true,
    type: "string",
  },
  {
    label: "Description",
    sorting: true,
    dataKey: "Description",
    isFilter: true,
    type: "string",
  },
  {
    label: "GroupID Mandatory",
    sorting: true,
    dataKey: "IsGroupIDMandatory",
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
    label: "Exam Authorization Required",
    sorting: true,
    dataKey: "IsExamAuthorizationRequired",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Material Authorization Required",
    sorting: true,
    dataKey: "IsMaterialAuthorizationRequired",
    isFilter: false,
    type: "boolean",
  },
  {
    label: "Process Mode",
    sorting: true,
    dataKey: "ProcessMode",
    isFilter: true,
    type: "string",
  },
  {
    label: "CPT Code for New Patient",
    sorting: true,
    dataKey: "BillingCptCodeIdForNewPatient",
    isFilter: true,
    type: "string",
  },
  {
    label: "CPT Code for Existing Patient",
    sorting: true,
    dataKey: "BillingCptCodeIdForExistingPatient",
    isFilter: true,
    type: "string",
  },
  {
    label: "Created Date",
    sorting: true,
    dataKey: "CreatedOn",
    isFilter: false,
    type: "string",
  },
  {
    label: "Deactivated Date",
    sorting: true,
    dataKey: "DeactivatedOn",
    isFilter: false,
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

export const AddNewCarrierConstants = {
  ERROR: {
    FORM_VALIDATION_ERROR:
      "Please fill all the required fields with valid data",
    CODE: "Please enter code",
    CODE_INVALID: "Please enter valid code",
    DESCRIPTION: "Please enter description",
    DESCRIPTION_INVALID: "Please enter valid description",
    TAX_ENTITY: "Please enter tax entity",
    PAYER_ID: "Please enter payer id",
    PAYER_ID_INVALID: "Please enter valid plyer id",
    CPT_CODE_FOR_NEW_PATIENT: "Please enter cpt code for patient",
    CPT_CODE_FOR_EXISTING_PATIENT: "Please enter cpt code for existing patient",
    PROCESS_MODE: "Please enter process mode",
    ADDRESS_LINE_1: "Please enter address line 1",
    ADDRESS_LINE_1_INVALID: "Please enter valid address line 1",
    ADDRESS_LINE_2: "Please enter address line 2",
    ADDRESS_LINE_2_INVALID: "Please enter valid address line 2",

    ZIP_CODE: "Please enter zip code",
    ZIP_CODE_INVALID: "Please enter valid zip code",
    WEBSITE: "Please enter website",
    WEBSITE_INVALID: "Please enter valid website",
    COUNTRY_CODE: "Please select country code",
    MOBILE_NUMBER: "Please enter mobile number",
    STORE: "Please select store",
    COMPANY: "Please select company",
    TAX_ENTITY_AVAILABILITY: "Please select tax entity",
    DMA: "Please select DMA",
    INSURANCE_EXPIRATION_LIMIT: "Please select insurance expiration limit",
    INSURANCE_EXPIRATION_LIMIT_DAYS:
      "Please enter insurance expiration limit days",
    INSURANCE_EXPIRATION_LIMIT_DAYS_INVALID:
      "Please enter valid insurance expiration limit days",
    AVAILABILITY: "Please select at least one availability",
    CITY_REQUIRED: "Please enter city",
    ZIP_VALIDATE: "Please enter valid zip code or remove the address line1",
    ADDRESS_VALIDATE: "Please enter address line1 or remove the zip code",
  },
  PLACEHOLDER: {
    CODE: "Enter code",
    DESCRIPTION: "Enter description",
    TAX_ENTITY: "Enter tax entity",
    PAYER_ID: "Enter payer id",
    CPT_CODE_FOR_NEW_PATIENT: "Enter cpt code for patient",
    CPT_CODE_FOR_EXISTING_PATIENT: "Enter cpt code for existing patient",
    PROCESS_MODE: "Select process mode",
    ADDRESS_LINE_1: "Enter address line 1",
    ADDRESS_LINE_2: "Enter address line 2",
    ZIP_CODE: "Enter zip code",
    WEBSITE: "Enter URL",
    COUNTRY_CODE: "Select",
    MOBILE_NUMBER: "Enter phone number",
    STORE: "Select Store",
    COMPANY: "Select Company",
    TAX_ENTITY_AVAILABILITY: "Select Tax Entity",
    DMA: "Select DMA",
    INSURANCE_EXPIRATION_LIMIT: "Select insurance expiration limit",
    INSURANCE_EXPIRATION_LIMIT_DAYS: "Enter insurance expiration limit days",
    CITY: "Select City",
  },
};

export const MAX_ALLOWED_PHONE_NUMBERS = 2;

export const formFieldsCharLimit = {
  code: 15,
  description: 100,
  payerId: 50,
  addressLine1: 700,
  addressLine2: 700,
  zipCode: 10,
  website: 50,
  phoneNumber: 10,
};
