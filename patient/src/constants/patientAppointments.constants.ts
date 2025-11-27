import { TableHeaderOptions } from "@/types/BaseInput.types";

export const AppointmentsTableHeader: TableHeaderOptions[] = [
  {
    id: "Id",
    name: "Booking ID",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  { id: "Store", name: "Store", isSort: true, isFilter: true, type: "string" },
  {
    id: "OnSiteDoctor",
    name: "Onsite Doctor Reason",
    isSort: true,
    isFilter: false,
  },
  { id: "Start", name: "Start", isSort: false, isFilter: false },
  { id: "End", name: "End", isSort: false, isFilter: false },
  { id: "Type", name: "Type", isSort: true, isFilter: true, type: "string" },
  {
    id: "Status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "ExamOnly", name: "Exam Only", isSort: true, isFilter: false },
  { id: "CreatedOn", name: "Created On", isSort: true, isFilter: false },
  { id: "Employee", name: "Employee", isSort: true, isFilter: false },
  {
    id: "BookingSource",
    name: "Booking Source",
    isSort: true,
    isFilter: false,
  },
  { id: "History", name: "History", isSort: false, isFilter: false },
];

export const AppointmentsHistoryTableHeader: TableHeaderOptions[] = [
  { id: "addedOn", name: "Added On", isSort: true },
  { id: "createdAt", name: "Store", isSort: true },
  { id: "employeeName", name: "Employee Name", isSort: true },
  { id: "bookingSource", name: "Booking Source", isSort: true },
  { id: "details", name: "Details", isSort: false },
];
