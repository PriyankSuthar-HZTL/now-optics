import { BillingClaimTableHeaderDTO } from "@/types/billingClaim";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Billing Claim Status", href: "/billing-claim-status" },
];

export const billingClaimTableHeader: BillingClaimTableHeaderDTO[] = [
  {
    label: "Status",
    sorting: true,
    dataKey: "Name",
    type: "string",
    isFilter: true,
  },
  {
    label: "Status Description",
    sorting: true,
    dataKey: "Description",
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

export const AddNewBillingClaimStatusConstants = {
  ERROR: {
    STATUS: "Please enter status",
    DESCRIPTION: "Please enter status description",
    DESCRIPTION_INVALID: "Please enter valid description",
  },
  PLACEHOLDER: {
    STATUS: "Enter Status",
    STATUS_DESCRIPTION: "Enter Description",
  },
};

export const BILLING_CLAIM_STATUS_MAX_LENGTH = 100;
export const BILLING_CLAIM_DESCRIPTION_MAX_LENGTH = 500;
