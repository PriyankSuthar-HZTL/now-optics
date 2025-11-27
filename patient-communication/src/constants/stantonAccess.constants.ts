import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const StantonAccessTableHeader: TableHeaderOptions[] = [
  {
    id: "Type",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "IsReminder",
    name: "Is Reminder",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsSms",
    name: "Send SMS",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsEmail",
    name: "Send Email",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
];

export const StantonAccessCols = {
  columns: [
    {
      id: "Type",
      label: "Status",
      sorting: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "IsReminder",
      label: "Is Reminder",
      sorting: true,
      isFilter: true,
      type: "boolean",
    },
    {
      id: "IsSms",
      label: "Send SMS",
      sorting: true,
      isFilter: true,
      type: "boolean",
    },
    {
      id: "IsEmail",
      label: "Send Email",
      sorting: true,
      isFilter: true,
      type: "boolean",
    },
  ],
    showTableAction: true,
};

export const stantonAccessModalFields = [
  {
    keyName: "type",
    label: "Type",
    isMultiple: false,
    required: false,
    isDropdown: true,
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
