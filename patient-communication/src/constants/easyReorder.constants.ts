import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const EasyReorderTableHeader: TableHeaderOptions[] = [
  {
    id: "SubscriptionStatus",
    name: "Subscription Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "AutomaticSubscriptionCancelledReason",
    name: "Automatic Subscription Cancelled Reason",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OtherType",
    name: "Other Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "IsReminder",
    name: "Is Reminder",
    isSort: true,
    isFilter: false,
    type: "boolean",
  },
  {
    id: "IsSms",
    name: "Send SMS",
    isSort: true,
    isFilter: false,
    type: "boolean",
  },
  {
    id: "IsEmail",
    name: "Send Email",
    isSort: true,
    isFilter: false,
    type: "boolean",
  },
  {
    id: "SmsContent",
    name: "SMS Content",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "SmsContentVariables",
    name: "SMS Variables",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const EasyReorderCols = {
  columns: [
    {
      id: "SubscriptionStatus",
      label: "Subscription Status",
      sorting: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "AutomaticCancelledReason",
      label: "Automatic Subscription Cancelled Reason",
      sorting: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "OtherType",
      label: "Other Type",
      sorting: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "IsReminder",
      label: "Is Reminder",
      sorting: true,
      isFilter: false,
      type: "boolean",
    },
    {
      id: "IsSms",
      label: "Send SMS",
      sorting: true,
      isFilter: false,
      type: "boolean",
    },
    {
      id: "IsEmail",
      label: "Send Email",
      sorting: true,
      isFilter: false,
      type: "boolean",
    },
    {
      id: "SmsContent",
      label: "SMS Content",
      sorting: false,
      isFilter: false,
      type: "string",
    },
    {
      id: "SmsContentVariables",
      label: "SMS Variables",
      sorting: false,
      isFilter: false,
      type: "string",
    },
  ],
  showTableAction: true,
};

export const EasyReorderFormFields = [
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
    required: false,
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

