export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Rule", href: "/rule" },
];

export const ruleTableHeader = [
  {
    label: "Store",
    sorting: true,
    dataKey: "Store",
    type: "string",
    isFilter: true,
  },
  {
    label: "Insurance Carrier",
    sorting: true,
    dataKey: "InsuranceCarrier",
    type: "string",
    isFilter: true,
  },
  {
    label: "Claim Type",
    sorting: true,
    dataKey: "ClaimType",
    type: "string",
    isFilter: true,
  },
  {
    label: "Rule Type",
    sorting: true,
    dataKey: "RuleType",
    type: "string",
    isFilter: true,
  },
  {
    label: "From Date",
    sorting: true,
    dataKey: "FromDate",
    type: "string",
    isFilter: false,
  },
  {
    label: "To Date",
    sorting: true,
    dataKey: "ToDate",
    type: "string",
    isFilter: false,
  },
  {
    label: "EIN",
    sorting: true,
    dataKey: "Ein",
    type: "string",
    isFilter: true,
  },
  {
    label: "NPI Number",
    sorting: true,
    dataKey: "Npinumber",
    type: "string",
    isFilter: true,
  },
  {
    label: "Action",
    sorting: false,
    dataKey: "Action",
    type: "",
    isFilter: false,
  },
];

export const EIN_MAX_LENGTH = 15;
export const NPI_NUMBER_MAX_LENGTH1 = 10;
export const NPI_NUMBER_MAX_LENGTH2 = 15;
export const NPI_NUMBER_MAX_VALUE = 999999999999999;

export const RuleConstants = {
  ERROR: {
    STORE: "Please select store",
    INSURANCE_CARRIER: "Please select insurance carrier",
    CLAIM_TYPE: "Please select claim type",
    RULE_TYPE: "Please select rule type",
    FROM_DATE: "Please select from date",
    TO_DATE: "Please select to date",
    TO_DATE_GREATER_THAN_FROM_DATE: "To date should be greater than from date",
    EIN: "Please enter ein",
    EIN_LENGTH: `EIN should not be greater then ${EIN_MAX_LENGTH} digits`,
    NPI_NUMBER: `Please enter npi number`,
    NPI_NUMBER_LENGTH: `NPI number should be ${NPI_NUMBER_MAX_LENGTH1} or ${NPI_NUMBER_MAX_LENGTH2} digits`,
  },
  PLACEHOLDER: {
    STORE: "Select store",
    INSURANCE_CARRIER: "Select insurance carrier",
    CLAIM_TYPE: "Select claim type",
    RULE_TYPE: "Select rule type",
    EIN: "Enter EIN",
    NPI_NUMBER: "Enter NPI number",
  },
};
