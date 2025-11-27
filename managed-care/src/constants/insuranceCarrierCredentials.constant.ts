import { InsuranceCarrierCredentialsTableHeaderDTO } from "@/types/insuranceCarrierCredentials.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Store Credentials", href: "/" },
];

export const insuranceCarrierCredentialsTableHeader: InsuranceCarrierCredentialsTableHeaderDTO[] =
  [
    {
      label: "Insurance Carrier",
      sorting: true,
      dataKey: "InsuranceCarrierName",
      isFilter: true,
      type: "string",
    },
    {
      label: "Store Id",
      sorting: true,
      dataKey: "StoreName",
      isFilter: true,
      type: "string",
    },
    {
      label: "Type",
      sorting: true,
      dataKey: "CredentialType",
      isFilter: true,
      type: "string",
    },
    {
      label: "Exam Username",
      sorting: true,
      dataKey: "ExamUsername",
      isFilter: true,
      type: "string",
    },
    {
      label: "Exam Password",
      sorting: true,
      dataKey: "ExamPassword",
      isFilter: true,
      type: "string",
    },
    {
      label: "Material Username",
      sorting: true,
      dataKey: "MaterialUsername",
      isFilter: true,
      type: "string",
    },
    {
      label: "Material Password",
      sorting: true,
      dataKey: "MaterialPassword",
      isFilter: true,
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
export const USERNAME_MAX_LENGTH = 100;
export const PASSWORD_MAX_LENGTH = 100;

export const AddNewInsuranceConstants = {
  ERROR: {
    EXAM_USERNAME: "Please enter exam username",
    EXAM_PASSWORD: "Please enter exam password",
    MATERIAL_USERNAME: "Please enter material username",
    MATERIAL_PASSWORD: "Please enter material password",
    CARRIER: "Please select carrier",
    TYPE: "Please Select Type",
    STOREID: "Please select store",
    USERNAME_MAX_LENGTH: `Username should not be greater then ${USERNAME_MAX_LENGTH} digits`,
    PASSWORD_MAX_LENGTH: `Password should not be greater then ${PASSWORD_MAX_LENGTH} digits`,
  },
  PLACEHOLDER: {
    EXAM_USERNAME: "Enter exam username",
    EXAM_PASSWORD: "Enter exam password",
    MATERIAL_USERNAME: "Enter material username",
    MATERIAL_PASSWORD: "Enter material password",
    CARRIER: "Select Carrier",
    STOREID: "Select Store",
    TYPE: "Select Type",
  },
  TYPECODE: {
    EXAM_ONLY: "ExamOnly",
    MATERIAL_ONLY: "MaterialOnly",
    EXAM_AND_MATERIAL: "ExamAndMaterial",
  },
};
