import { AppointmentsDTO } from "../types/appointments.types";

export const AppointmentsConstants: AppointmentsDTO = {
  HOME: "Home",
  APPOINTMENTS: "Appointments",
  SEE_DETAILS: "See Details",
  LINKS: [
    { label: "Home", href: "/" },
    { label: "Appointments", href: "/appointments" },
  ],
};
