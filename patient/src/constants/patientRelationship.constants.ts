import { TableHeaderOptions } from "@/types/BaseInput.types";

export const RelationTableHeader: TableHeaderOptions[] = [
  {
    id: "relatedPatientId",
    name: "Patient ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  { id: "name", name: "Name", isSort: true, isFilter: true, type: "string" },
  {
    id: "relation",
    name: "Relation",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "date", name: "Date", isSort: true },
  { id: "action", name: "Action", isSort: false },
];
