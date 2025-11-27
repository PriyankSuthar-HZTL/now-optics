import { MyAccountAppointmentsType } from "@/types/MyAccount.types";

export const myAccountAppointmentsMock: Array<MyAccountAppointmentsType> = [
  {
    Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
    DateAndTime: "2023-10-08T10:34:59.0433333",
    Type: "Eye Exam",
    Status: "Rescheduled",
    action: "",
    Id: 1,
    IsEditable: true,
  },
  {
    action: "",
    Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
    DateAndTime: "2023-10-08T10:34:59.0433333",
    Type: "Eye Exam",
    Status: "Canceled",
    Id: 2,
    IsEditable: true,
  },
  {
    Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
    DateAndTime: "2023-10-08T10:34:59.0433333",
    Type: "Eye Exam",
    Status: "Canceled",
    action: "",
    Id: 3,
    IsEditable: true,
  },
];
