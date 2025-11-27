import { AppointmentDetailsDataDTO } from "../types/appointments.types";

export const appointmentDetailsData: AppointmentDetailsDataDTO = {
  patientName: "Cena, John",
  reference: 7002,
  patientAge: 35,
  phoneNumber: 986 - 845 - 5216,
  appointmentDateTime: "11/25/2001 11:00 AM",
  appointmentType: [
    {
      key: 1,
      value: "Eye Exam",
    },
  ],
  onSiteDoctor: [
    {
      key: 1,
      value: "Yes",
    },
  ],
  reasonForInHouseVisit: [
    {
      key: 1,
      value: "Age Restriction",
    },
  ],
  specialNeeds: [],
  note: "",
  callReference: "",
};
