export const WarrantySetupTableHeader = [
  {
    id: "WarrantyMasterProduct",
    name: "Plan",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "ProductType",
    name: "Product Type",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "ValidityPeriodInDays",
    name: "Validity",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 300,
  },
  {
    id: "DiscountType",
    name: "Discount Type",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "DiscountValue",
    name: "Discount Value",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 300,
  },
  {
    id: "Remark",
    name: "Remark",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 300,
  },
];

export const AddNewWarrantySetupConstants = {
  ERROR: {
    PLAN: "Plan is Required",
    PRODUCT_TYPE: "Product Type is Required",
    VALIDITY: "Validity is Required",
    INVALID_VALIDITY: "Validity should be greater than 1",
    DISCOUNT_TYPE: "Discount Type is Required",
    DISCOUNT_VALUE: "Discount Value is Required",
    INVALID_DISCOUNT: "Discount value should be in between 1 and 100",
    REMARK: "",
  },
  PLACEHOLDER: {
    PLAN: "Select Plan",
    PRODUCT_TYPE: "Select Product Type",
    VALIDITY: "No Of Days",
    DISCOUNT_TYPE: "Select Discount Type",
    DISCOUNT_VALUE: "Enter Discount Value",
    REMARK: "Enter Remark",
  },
};

export const REMARK_MAX_LENGTH = 500;
