import {
  ClaimDetailsTableHeaderDTO,
  ClaimHcfaFormFields,
  ClaimPaymentsACOPITableHeaderDTO,
  ClaimPaymentsClaimHeaderItemDTO,
  ClaimStatusTrackingTableHeaderItem,
  ClaimTableHeaderDTO,
  PaymentDetailsTableHeaderDTO,
} from "../types/claims.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "" },
  { label: "Claims", href: "/claims" },
];

export const ClaimTableHeader: ClaimTableHeaderDTO[] = [
  {
    label: "Status",
    sorting: true,
    dataKey: "ClaimStatus",
    type: "string",
    isFilter: true,
  },
  {
    label: "Store",
    sorting: true,
    dataKey: "StoreNumber",
    type: "string",
    isFilter: true,
  },
  {
    label: "Claim ID",
    sorting: true,
    dataKey: "ClaimNumber",
    type: "string",
    isFilter: true,
    defaultFilterOption: 3
  },
  {
    label: "Claim Date",
    sorting: true,
    dataKey: "ClaimDate",
    type: "string",
    isFilter: false,
  },
  {
    label: "Patient ID",
    sorting: false,
    dataKey: "PatientId",
    type: "number",
    isFilter: true,
  },
  {
    label: "Patient Name",
    sorting: true,
    dataKey: "PatientName",
    type: "string",
    isFilter: true,
  },
  {
    label: "Order Number",
    sorting: true,
    dataKey: "OrderNumber",
    type: "string",
    isFilter: true,
    defaultFilterOption: 3
  },
  {
    label: "Order Date",
    sorting: true,
    dataKey: "OrderDate",
    type: "string",
    isFilter: false,
  },
  {
    label: "Carrier",
    sorting: true,
    dataKey: "InsuranceCarrier",
    type: "string",
    isFilter: true,
  },
  {
    label: "Copay",
    sorting: true,
    dataKey: "Copay",
    type: "number",
    isFilter: true,
  },
  {
    label: "Collector",
    sorting: true,
    dataKey: "Collector",
    type: "string",
    isFilter: true,
  },
  {
    label: "Insurance Responsibility",
    sorting: true,
    dataKey: "InsuranceResponsibility",
    type: "float",
    isFilter: true,
  },
  {
    label: "Insurance Payment",
    sorting: true,
    dataKey: "InsurancePayment",
    type: "float",
    isFilter: true,
  },
  {
    label: "Payment Date",
    sorting: true,
    dataKey: "LastPaymentDate",
    type: "string",
    isFilter: false,
  },
  {
    label: "Total WriteOff",
    sorting: true,
    dataKey: "TotalWriteOff",
    type: "float",
    isFilter: true,
  },
  {
    label: "Insurance Balance",
    sorting: true,
    dataKey: "InsuranceBalance",
    type: "float",
    isFilter: true,
  },
  {
    label: "Action",
    sorting: false,
    type: "string",
    dataKey: "Action",
    isFilter: false,
  },
];

export const ClaimStatusTrackingTableHeader: ClaimStatusTrackingTableHeaderItem[] =
  [
    { label: "Claim ID", sorting: true, dataKey: "ClaimId" },
    { label: "Status", sorting: true, dataKey: "Status" },
    {
      label: "Created/Modified On",
      sorting: true,
      dataKey: "CreatedOn",
    },
    { label: "Updated By", sorting: true, dataKey: "UpdatedBy" },
    { label: "Remark", sorting: true, dataKey: "Remark" },
  ];

export const ClaimStatusAddRemarkConstants = {
  ERROR: {
    STATUS: "Please select new status",
    REMARK: "Please enter remark",
  },
  PLACEHOLDER: {
    STATUS: "Select status",
    REMARK: "Enter remark",
  },
};

export const hcfaLinks = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "" },
  { label: "Claims", href: "/managed-care/claims" },
  { label: "HCFA PDF", href: "/hcfa-pdf" },
];

export const ClaimPaymentsClaimHeaderItems: ClaimPaymentsClaimHeaderItemDTO[] =
  [
    { label: "Patient Claim Id", valueKey: "patientClaimId" },
    { label: "Ins. Carrier", valueKey: "insCarrier" },
    { label: "Patient Name", valueKey: "patientName" },
    { label: "Location", valueKey: "location" },
    { label: "Pre Auth", valueKey: "preAuth" },
    { label: "Order Date", valueKey: "orderDate" },
    { label: "Claim Date", valueKey: "claimDate" },
    { label: "Batch No", valueKey: "batchNo" },
    { label: "Copay", valueKey: "copay" },
    { label: "Patient Paid", valueKey: "patientPaid" },
    { label: "POS", valueKey: "pos" },
    { label: "Provider", valueKey: "provider" },
    { label: "Ins. Resp.", valueKey: "insResp" },
    { label: "Ins. Payments", valueKey: "insPayments" },
    { label: "Adj. Totals", valueKey: "adjTotals" },
    { label: "Memo", valueKey: "memo" },
    { label: "Write Off", valueKey: "writeOff" },
  ];

export const ClaimPaymentsAddCheckOrPaymentInfoTableHeader: ClaimPaymentsACOPITableHeaderDTO[] =
  [
    { label: "Check No" },
    { label: "CPT CODE" },
    { label: "Check Date" },
    { label: "Payment Type" },
    { label: "Contractual Adj" },
    { label: "Adjustment Reason" },
    { label: "Payment Amt" },
    { label: "Refund" },
    { label: "Action" },
  ];

export const ClaimPaymentsACOPIConstants = {
  ERROR: {
    CHECK_NO: "Please select check no",
    CPT_CODE: "Please select CPT code",
    BATCH_NO: "Please enter batch no",
    CONTRACTUAL_ADJ: "Please enter contractual adj",
    PAYMENT_AMOUNT: "Please enter payment amount",
    ADJUSTMENT_REASON: "Please enter adjustment reason",
  },
  PLACEHOLDER: {
    CHECK_NO: "Select check no",
    CPT_CODE: "Select CPT code",
    BATCH_NO: "Enter batch no",
    CONTRACTUAL_ADJ: "Enter contractual adj",
    PAYMENT_AMOUNT: "Enter payment amount",
    ADJUSTMENT_REASON: "Enter adjustment reason",
  },
};

export const claimDetailsTableHeader: ClaimDetailsTableHeaderDTO[] = [
  { label: "Product", sorting: true, dataKey: "ProductCode" },
  { label: "CPT", sorting: true, dataKey: "CptCode" },
  { label: "M1", sorting: true, dataKey: "M1" },
  { label: "M2", sorting: true, dataKey: "M2" },
  { label: "M3", sorting: true, dataKey: "M3" },
  { label: "Order Amount", sorting: true, dataKey: "OrderAmount" },
  { label: "Copay", sorting: true, dataKey: "Copay" },
  { label: "Ins. Balance", sorting: true, dataKey: "InsuranceBalance" },
];

export const paymentDetailsTableHeader: PaymentDetailsTableHeaderDTO[] = [
  { label: "Date" },
  { label: "Insurence Payment" },
  { label: "Write Off" },
  { label: "WriteOff Reason" },
  { label: "Refund " },
  { label: "Refund Reason" },
  { label: "Secondary Discount" },
  { label: "Contractual Adjustment" },
  { label: "Contractual Adj. Reason" },
];

export const claimsTableSearchBoxConstants = {
  ERROR: {
    FROM_ORDER_DATE: "Please select from date",
    TO_ORDER_DATE: "Please select to date",
    INVALID_DATE: "Invalid date",
  },
  PLACEHOLDER: {
    FROM_ORDER_DATE: "Enter from date",
    TO_ORDER_DATE: "Enter to date",
  },
};

export const claimExcelExportConstants = {
  ERROR: {
    DATA_LIMIT_EXCEEDED:
      "Exceeded the maximum number of data limit to export the data",
  },
  SUCCESS: {
    EXPORT_SUCCESS: "File exported successfully",
  },
  MAX_DATA_LIMIT: 1500,
  FILE_NAME: "Claims.xlsx",
  SHEET_NAME: "Claims",
};

export const editHcfaFormFieldsData: ClaimHcfaFormFields[] = [
  {
    label: "Insured ID Number (Box 1a)",
    dataKey: "Box1aInsuredIdNumber",
    inputType: "TEXT",
  },
  {
    label: "Patient Name (Box 2)",
    dataKey: "Box2PatientName",
    inputType: "TEXT",
  },
  {
    label: "Patient DOB (Box 3)",
    dataKey: "Box3PatientDob",
    inputType: "DATE",
  },
  {
    label: "Insured Name (Box 4)",
    dataKey: "Box4InsuredName",
    inputType: "TEXT",
  },
  {
    label: "Patient Relationship to Insured (Box 6)",
    dataKey: "Box6PatientRelationToInsured",
    inputType: "SELECT",
  },
  {
    label: "Insured Address (Box 7)",
    dataKey: "Box7InsuredAddress",
    inputType: "TEXT",
  },
  {
    label: "Insured DOB (Box 11a)",
    dataKey: "Box11aInsuredDob",
    inputType: "DATE",
  },
  {
    label: "Additional Claim Information (Box 19)",
    dataKey: "Box19AdditionalClaimInfo",
    inputType: "TEXT",
  },
  {
    label: "Prior Authorization Number (Box 23)",
    dataKey: "Box23PriorAuthorizationNumber",
    inputType: "TEXT",
  },
  {
    label: "Federal Tax ID (Box 25)",
    dataKey: "Box25FedTaxId",
    inputType: "TEXT",
  },
];
export const claimHcfaFormBox24TableFieldsData: ClaimHcfaFormFields[] = [
  {
    label: "DOS From Date",
    dataKey: "Box24aDosFromDateString",
    inputType: "DATE",
  },
  {
    label: "DOS To Date",
    dataKey: "Box24aDosToDateString",
    inputType: "DATE",
  },
  {
    label: "POS",
    dataKey: "Box24bPos",
    inputType: "TEXT",
  },
  {
    label: "EMG",
    dataKey: "Box24cEmg",
    inputType: "TEXT",
  },
  {
    label: "CPT/HCPCS",
    dataKey: "Box24dCpt",
    inputType: "TEXT",
  },
  {
    label: "Modifier1",
    dataKey: "Box24dMod1",
    inputType: "TEXT",
  },
  {
    label: "Modifier2",
    dataKey: "Box24dMod2",
    inputType: "TEXT",
  },
  {
    label: "Modifier3",
    dataKey: "Box24dMod3",
    inputType: "TEXT",
  },
  {
    label: "Modifier4",
    dataKey: "Box24dMod4",
    inputType: "TEXT",
  },
  {
    label: "Diagnosis Ptr",
    dataKey: "Box24eDiagPtr",
    inputType: "TEXT",
  },
  {
    label: "$Charges",
    dataKey: "Box24fCharges",
    inputType: "NUMBER",
  },
  {
    label: "Days Or Units",
    dataKey: "Box24gUnits",
    inputType: "TEXT",
  },
  {
    label: "Epsdt Family Plan",
    dataKey: "Box24hEpsdtFamilyPlan",
    inputType: "TEXT",
  },
  {
    label: "ID Qual",
    dataKey: "Box24iRenderingProviderIdQual",
    inputType: "TEXT",
  },
  {
    label: "Rendering Provider ID",
    dataKey: "Box24jRenderingProviderId",
    inputType: "TEXT",
    minWidth: 130,
  },
];

export const calimHcfaFormBox32FieldData: ClaimHcfaFormFields[] = [
  {
    label: "Location Name",
    dataKey: "Box32ServiceFacilityLocName",
    inputType: "TEXT",
  },
  {
    label: "Location Address",
    dataKey: "Box32ServiceFacilityLocAddress",
    inputType: "TEXT",
  },
  {
    label: "Location City State Zip",
    dataKey: "Box32ServiceFacilityLocCityStateZip",
    inputType: "TEXT",
  },
  {
    label: "NPI",
    dataKey: "Box32aServiceFacilityNpi",
    inputType: "TEXT",
  },
  {
    label: "Other Id",
    dataKey: "Box32bServiceFacilityOtherId",
    inputType: "TEXT",
  },
];

export const calimHcfaFormBox33FieldData: ClaimHcfaFormFields[] = [
  {
    label: "Phone Number",
    dataKey: "Box33BillingProviderPhoneNo",
    inputType: "TEXT",
  },
  {
    label: "Provider Name",
    dataKey: "Box33BillingProviderName",
    inputType: "TEXT",
  },
  {
    label: "Provider Address",
    dataKey: "Box33BillingProviderAddress",
    inputType: "TEXT",
  },
  {
    label: "City State Zip",
    dataKey: "Box33BillingProviderCityStateZip",
    inputType: "TEXT",
  },
  {
    label: "NPI",
    dataKey: "Box33aBillingProviderNpi",
    inputType: "TEXT",
  },
  {
    label: "Other ID",
    dataKey: "Box33bBillingProviderOtherId",
    inputType: "TEXT",
  },
];
