import { TableHeaderOptions } from "@/types/BaseInput.types";

export const LINKS = [
  { label: "Home", href: "/" },
  { label: "Distribution Center Setup", href: "/setup/distribution-center" },
];

export const DC_HEADING = "DC Setup";

export const DCTableHeader: TableHeaderOptions[] = [
  {
    id: "DistributionNumber",
    name: "DC Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Name",
    name: "DC Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "CanShipToPatient",
    name: "Can Ship to Patient",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "InnovationLabNumber",
    name: "Lab Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PhoneNumber",
    name: "Phone Number",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const MESSAGES = {
  DELETE_DC: 'Are you sure you want to delete this distribution center?',
  ARCHIVE_DC: 'Are you sure you want to activate this distribution center?',
  RXI_VALIDATION_MESSAGE: "Either RXI folder or innovation URL is required",
  URL_VALIDATION_MESSAGE: "Either innovation URL or RXI folder  is required"
}

export const MODAL_TITLES = {
  EDIT_MODAL: 'Edit DC',
  ADD_MODAL: 'Add DC',
}
