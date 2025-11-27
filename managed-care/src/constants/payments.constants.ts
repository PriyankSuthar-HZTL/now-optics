import { paymentsTableHeaderDTO } from "../types/payments.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
];

export const paymentsTableHeader: paymentsTableHeaderDTO[] = [
  {
    label: "Claim #",
    sorting: true,
  },
  {
    label: "Order #",
    sorting: true,
  },
  {
    label: "Retail Price",
    sorting: true,
  },
  {
    label: "Tax Amount",
    sorting: true,
  },
  {
    label: "Contractual Adj.",
    sorting: true,
  },
  {
    label: "Secondary Discount",
    sorting: true,
  },
  {
    label: "Patient Copay",
    sorting: true,
  },
  {
    label: "Insurance Payment",
    sorting: true,
  },
  {
    label: "Write Off",
    sorting: true,
  },
  {
    label: "Refund",
    sorting: true,
  },
  {
    label: "Insurance Balance",
    sorting: true,
  },
  {
    label: "Insurance Billed",
    sorting: true,
  },
  {
    label: "Action",
    sorting: false,
  },
];
