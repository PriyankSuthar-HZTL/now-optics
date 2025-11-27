import { TableHeaderOptions } from "@root/host/src/types/Header.types";

export const InsuranceCol: TableHeaderOptions[] = [
  {
    id: "CartId",
    name: "Cart ID",
  },
  {
    id: "Description",
    name: "Description",
  },
  {
    id: "PurchasePrice",
    name: "Purchase Price",
  },
  {
    id: "CoPay",
    name: "Co-Pay",
  },
  {
    id: "PatientResponsibility",
    name: "Patient Responsibility",
  },
  {
    id: "Savings",
    name: "Savings",
  },
  {
    id: "Insurance",
    name: "Insurance",
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
  },
];

export const errorMessage = {
  INSURANCE_PLAN: "Please select Insurance Plan",
  REFERRING_PHYSICIAN_NAME: "Please enter Referring Physician Name",
  REFERRING_PHYSICIAN_NPI: "Please enter Referring Physician NPI",
  LEFT_EYE_SURGERY: "Please select left eye surgery date",
  RIGHT_EYE_SURGERY: "Please select right surgery date",
  SUCCESS: "Insurance Applied Successfully",
  REMOVE_INSURANCE: "Insurance Data Removed Successfully",
};
