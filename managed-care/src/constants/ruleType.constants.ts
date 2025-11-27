import { RuleTypeTableHeader } from "../types/ruleType.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Rule", href: "/rule" },
];

export const RuleTypeTableHeaders: RuleTypeTableHeader[] = [
  {
    label: "Name",
    sorting: true,
    dataKey: "Name",
    type: "string",
    isFilter: true,
  },
  {
    label: "Exam Rendering NPI",
    sorting: true,
    dataKey: "EyeExamRenderingNpi",
    type: "string",
    isFilter: true,
  },
  {
    label: "Exam Tax ID",
    sorting: true,
    dataKey: "EyeExamTax",
    type: "string",
    isFilter: true,
  },
  {
    label: "Exam Billing NPI",
    sorting: true,
    dataKey: "EyeExamBillingNpi",
    type: "string",
    isFilter: true,
  },
  {
    label: "Material Rendering NPI",
    sorting: true,
    dataKey: "MaterialRenderingNpi",
    type: "string",
    isFilter: true,
  },
  {
    label: "Material Tax ID",
    sorting: true,
    dataKey: "MaterialTax",
    type: "string",
    isFilter: true,
  },
  {
    label: "Material Billing NPI",
    sorting: true,
    dataKey: "MaterialBillingNpi",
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

export const RuleTypeConstants = {
  ERROR: {
    NAME: "Please enter name",
    NAME_LENGTH: "Name should be less than 50 characters",
    EXAM_RENDERING_NPI: "Please select exam rendering NPI",
    EXAM_TAX_ID: "Please select exam tax ID",
    EXAM_BILLING_NPI: "Please select exam billing NPI",
    MATERIAL_RENDERING_NPI: "Please select material rendering NPI",
    MATERIAL_TAX_ID: "Please select material tax ID",
    MATERIAL_BILLING_NPI: "Please select material billing NPI",
  },
  PLACEHOLDER: { NAME: "Enter Name" },
};

export const NAME_MAX_LENGTH = 50;
