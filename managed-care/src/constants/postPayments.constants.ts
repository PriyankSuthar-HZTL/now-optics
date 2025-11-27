import { PostpaymentsTableHeaderDTO } from "@/types/postPayments.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
];

export const AddNewPostPaymentConstants = {
  ERROR: {
    PATIENT_CLAIM_ID: "Please enter patient claim id",
    PATIENT_ID: "Please enter patient id",
    PATIENT_NAME: "Please enter patient name",
    ORDER_NUMBER: "Please enter order number",
    ORDER_GROUP: "Please enter order group",
    DATE_OF_SERVICE: "Please enter date of service",
    INSURANCE_CARRIER: "Please select insurance carrier",
    CHECK_NUMBER: "Please enter check number",
    CHECK_DATE: "Please enter check date",
    CPT_CODE: "Please enter cpt code",
    INSURANCE_PAYMENT: "Please enter insurance payment",
    PATIENT_RESPONSIBILITY: "Please enter patient responsibility",
    COMPANY_CATEGORY: "Please select company category",
    POSTED_DATE: "Please enter posted date",
    BATCH_NUMBER: "Please enter batch number",
    SOURCE: "Please enter source",
    ADJUSTMENT_REASON: "Please enter adjustment reason",
    USER_NAME: "Please enter user name",
    STORE_NUMBER: "Please enter store number",
  },
  PLACEHOLDER: {
    PATIENT_CLAIM_ID: "Enter Patient Claim ID",
    PATIENT_ID: "Enter Patient ID",
    PATIENT_NAME: "Enter Patient Name",
    ORDER_NUMBER: "Enter Order Number",
    ORDER_GROUP: "Enter Order Group",
    DATE_OF_SERVICE: "Enter Date of Service",
    INSURANCE_CARRIER: "Select Insurance Carrier",
    CHECK_NUMBER: "Enter Check Number",
    CHECK_DATE: "Enter Check Date",
    CPT_CODE: "Select CPT Code",
    INSURANCE_PAYMENT: "Enter Insurance Payment",
    PATIENT_RESPONSIBILITY: "Enter Patient Responsibility",
    COMPANY_CATEGORY: "Select Company Category",
    POSTED_DATE: "Enter Posted Date",
    BATCH_NUMBER: "Enter Batch Number",
    SOURCE: "Select Source",
    ADJUSTMENT_REASON: "Select Adjustment Reason",
    USER_NAME: "Enter User Name",
    STORE_NUMBER: "Enter Store Number",
  },
};

export const PostpaymentsTableHeader: PostpaymentsTableHeaderDTO[] = [
  {
    label: "Order Number",
    sorting: true,
  },
  {
    label: "Order Group Number",
    sorting: true,
  },
  {
    label: "Order Date",
    sorting: true,
  },
  {
    label: "Check Date",
    sorting: true,
  },
  {
    label: "Claim",
    sorting: true,
  },
  {
    label: "Posted On",
    sorting: true,
  },
  {
    label: "Store",
    sorting: true,
  },
  {
    label: "Insurance Payment",
    sorting: true,
  },
  {
    label: "Insurance Carrier",
    sorting: true,
  },
  {
    label: "Patient Name",
    sorting: true,
  },
  {
    label: "Patient ID",
    sorting: true,
  },
  {
    label: "Adjustment",
    sorting: true,
  },
  {
    label: "Created By",
    sorting: true,
  },
  {
    label: "Action",
    sorting: false,
  },
];
