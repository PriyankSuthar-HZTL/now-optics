import { TableHeaderOptions } from "@/types/BaseInput.types";

export const InsuranceTableHeader: TableHeaderOptions[] = [
  {
    id: "planName",
    name: "Plan",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "carrierName",
    name: "Carrier",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "type", name: "Type", isSort: true, isFilter: true, type: "string" },
  {
    id: "status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "relationshipTypeName",
    name: "Relation to Insured",
    isSort: true,
    isFilter: false,
  },
  {
    id: "guarantorName",
    name: "Insured’s Name",
    isSort: true,
    isFilter: false,
  },
  {
    id: "expirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
  },
  { id: "action", name: "Action", isSort: false, isFilter: false },
];

export const filterByStatusOptions = [
  { value: "null", label: "View All" },
  { value: "true", label: "View Active" },
  { value: "false", label: "View Expired" },
];

export const selectCarrierOptions = [
  { Id: "vision", value: "vision", label: "Vision Carrier" },
  {
    Id: "health",
    value: "health",
    label: "Health Insurance",
  },
];

export const ACCEPTED_PAPER_CAPTURE_FORMATS = [".jpg", ".png", ".pdf", ".jpeg"];

export const ERROR_MESSAGE = {
  FIRST_NAME: "Please enter first name",
  LAST_NAME: "Please enter last name",
  DOB: "Please enter date of birth",
  CARRIER_TYPE: "Please select carrier type",
  INSURANCE_CARRIER_TYPE: "Please select insurance carrier type",
  INSURANCE_PLAN_TYPE: "Please select insurance plan type",
  EXPIRATION_DATE: "Please select expiration date",
  MEMBER_ID: "Please enter member ID",
  GROUP_ID: "Please enter group ID",
  MATERIAL_AUTHORIZATION: "Please enter material authorization",
  EXAM_AUTHORIZATION: "Please enter exam authorization",
  EMPLOYER: "Please enter employer",
  RELATIONSHIP_TYPE: "Please select relationship type",
  API_DEFAULT_ERROR_MESSAGE: "An error occurred, Please try again.",
  INVALID_FIRSTNAME: "Please enter valid first name",
  INVALID_LASTNAME: "Please enter valid last name",
  INVALID_DOB: "Please enter valid date of birth",
  INVALID_EXPIRATION_DATE:
    "Please enter a date within 5 years from the current date.",
  GENDER: "Please select gender.",
};
