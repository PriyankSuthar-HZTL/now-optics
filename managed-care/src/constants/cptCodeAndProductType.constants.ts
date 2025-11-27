import { CptCodeAndProductTypeTableHeaderDTO } from "../types/cptCodeAndProductType.types";

export const links = [
  { label: "Home", href: "/" },
  { label: "Managed Care", href: "/managed-care" },
  { label: "Cpt Code And Product Type", href: "/cpt-code-and-product-type" },
];

export const CptCodeAndProductTypeTableHeader: CptCodeAndProductTypeTableHeaderDTO[] =
  [
    {
      label: "CPT Code",
      dataKey: "CptCode",
      sorting: true,
      type: "string",
      isFilter: true,
    },
    {
      label: "Product Type",
      dataKey: "ProductType",
      sorting: true,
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

export const AddNewCptCodeAndProductTypeConstants = {
  ERROR: {
    CPT_CODE: "Please enter CPT Code",
    CPT_CODE_INVALID: "Please enter valid CPT Code",
    PRODUCT_TYPE: "Please select a Product Type",
  },
  PLACEHOLDER: {
    CPT_CODE: "Enter CPT Code",
    PRODUCT_TYPE: "Select Product Type",
  },
};

export const CPT_CODE_MAX_LENGTH = 200;
