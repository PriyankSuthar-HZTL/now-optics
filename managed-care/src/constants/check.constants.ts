export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Check", href: "/" },
];

export const checkTableHeader = [
  {
    label: "Check No.",
    sorting: true,
  },
  {
    label: "Check Date",
    sorting: true,
  },
  {
    label: "Created On",
    sorting: true,
  },
  {
    label: "Ins. Carrier",
    sorting: true,
  },
  {
    label: "Payment Type",
    sorting: true,
  },
  {
    label: "Check Amount",
    sorting: true,
  },
  {
    label: "Check Balance",
    sorting: true,
  },
  {
    label: "Action",
    sorting: false,
  },
];

export const checkErrorMessage = {
  CHECK_NUMBER: "Please enter check number",
  CHECK_DATE: "Please enter check date",
  CREATED_ON: "Please enter created on",
  INSURANCE_CARRIER: "Please select insurance carrier",
  PAYMENT_TYPE: "Please select payment type",
  CHECK_AMOUNT: "Please enter check amount",
  BALANCE_AMOUNT: "Please enter balance amount",
  EIN: "Please enter EIN",
};

export const checkPlaceholder = {
  CHECK_NUMBER: "Enter Check Number",
  INSURANCE_CARRIER: "Select Payment Type",
  PAYMENT_TYPE: "Select Payment Type",
  CHECK_AMOUNT: "Enter Check Amount",
  BALANCE_AMOUNT: "Enter Check Number",
  EIN: "Enter EIN",
};
