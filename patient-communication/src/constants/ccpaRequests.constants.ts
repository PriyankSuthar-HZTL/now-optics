import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const CCPA_REQUESTS_COLUMNS : TableHeaderOptions[] = [
  {
    name: "Status",
    id: "CcpaStatus",
    isSort: false,
    isFilter: true,
  },
  {
    id: "PatientId",
    name: "Patient ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    name: "First Name",
    id: "FirstName",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    name: "Last Name",
    id: "LastName",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    name: "Telephone",
    id: "Telephone",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    name: "Email",
    id: "Email",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    name: "Date of Birth",
    id: "DateOfBirth",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    name: "Date of Request",
    id: "DateOfRequest",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    name: "Website",
    id: "Website",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    name: "Send me a copy of my information",
    id: "SendCopy",
    isSort: false,
    isFilter: false,
  },
  {
    name: "Delete my personal information",
    id: "DeleteCopy",
    isSort: false,
    isFilter: false,
  },
  {
    name : "Opt out of promotional communication",
    id : "PromotionalCommunication",
    isSort : false,
    isFilter : false
  },
  {
    name: "Action",
    id: "Action",
    isSort: false,
    isFilter: false,
  },
];

export const CCPA_MODAL_COLUMNS = [
  {
    id: "PatientId",
    name: "Patient ID",
    type: "number",
    isSort: true,
    isFilter: true,
  },
  {
    id: "Status",
    name: "Status",
    type: "string",
    isSort: true,
    isFilter: true,
  },
  {
    id: "ModifiedOn",
    name: "Created/ModifiedOn",
    type: "string",
    isSort: true,
    isFilter: false,
  },
  {
    id: "UpdatedBy",
    name: "Updated By",
    type: "string",
    isSort: true,
    isFilter: true,
  },
  {
    id: "Note",
    name: "Note",
    type: "string",
    isSort: true,
    isFilter: true,
  },
];
