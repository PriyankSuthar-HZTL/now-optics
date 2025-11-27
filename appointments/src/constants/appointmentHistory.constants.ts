import {
  TableHeaderOptions,
} from "../types/appointments.types";

export const AppointmentHistoryConstants = {
  ID: "Id",
  HISTORY: "History",
  ITEMS_PER_PAGE: "items per page",
};

export const AppointmentsHistoryTableHeader: TableHeaderOptions[] = [
  { id: "addedOn", name: "Added On", isSort: true },
  { id: "createdAt", name: "Store", isSort: true },
  { id: "employeeName", name: "Employee Name", isSort: true },
  { id: "bookingSource", name: "Booking Source", isSort: true },
  { id: "details", name: "Details", isSort: false },
];
