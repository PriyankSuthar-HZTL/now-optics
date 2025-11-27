export const addOrderFormFields = [
  {
    keyName: "orderJobType",
    label: "Order Job Type",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "orderSource",
    label: "Order Source",
    value: "",
    isMultiple: true,
    required: true,
  },
  {
    keyName: "shippingMode",
    label: "Shipping Mode",
    value: "",
    isMultiple: true,
    required: true,
  },
  {
    keyName: "company",
    label: "Company",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "brand",
    label: "Brand",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "dma",
    label: "DMA",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "state",
    label: "State",
    value: "",
    isMultiple: true,
  },
];

export const dropDownList = [
  "Oliver Hansen",
  "Van Henry",
  "April Tucker",
  "Ralph Hubbard",
];

export const sendEmailFields = [
  {
    keyName: "brand",
    placeHolderName: "SO",
    type: "text",
    labelName: "Brand",
    required: false,
  },
  {
    keyName: "emailId",
    placeHolderName: "Email Template Id",
    type: "text",
    labelName: "Email Template ID",
    required: true,
  },
  {
    keyName: "brand",
    placeHolderName: "Email Template Id",
    type: "text",
    labelName: "Email Template Id (Partial)",
    required: false,
  },
];

export const sendReminderFields = [
  {
    keyName: "delayHours",
    showLabel: true,
    label: "Set Delay Time",
    firstItem: "Hours",
    width: "130px",
  },
  {
    keyName: "delayMins",
    showLabel: false,
    label: "",
    firstItem: "Minutes",
    width: "110px",
  },
  {
    keyName: "delaySecs",
    showLabel: false,
    label: "",
    firstItem: "Seconds",
    width: "110px",
  },
];

export const HOURS_IN_DAY = Array.from({ length: 24 }, (_, index) => ({
  Id: index,
  Description: index < 10 ? "0" + index : index.toString(),
  Code: index < 10 ? "0" + index : index.toString(),
}));
export const MINUTES_IN_HOUR = Array.from({ length: 60 }, (_, index) => ({
  Id: index,
  Description: index < 10 ? "0" + index : index.toString(),
  Code: index < 10 ? "0" + index : index.toString(),
}));

export const REMINDER_SIGN = [
  {
    Id: 1,
    Description: "+",
    Code: "+",
  },
  {
    Id: 2,
    Description: "-",
    Code: "-",
  },
];

export const ONLY_POSITIVE_REMINDER = [
  {
    Id: 1,
    Description: "+",
    Code: "+",
  },
];
