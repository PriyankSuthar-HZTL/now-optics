import { AppointmentTypesFormDTO } from "@/types/scheduler.types";

export const appointmentTypeMock = {
  Error: null,
  Result: [
    {
      BackgroundColor: "#2ae808",
      Id: 1,
      IsNonEyeExamType: false,
      Name: "Eye Exam",
      SequenceNumber: 1,
      Lane: "",
    },
    {
      BackgroundColor: "#FF5733",
      Id: 2,
      IsNonEyeExamType: true,
      Name: "Non-Eye Exam",
      SequenceNumber: 2,
      Lane: "",
    },
    {
      BackgroundColor: "#345678",
      Id: 3,
      IsNonEyeExamType: false,
      Name: "Another Exam",
      SequenceNumber: 3,
      Lane: "",
    },
    {
      BackgroundColor: "#AABBCC",
      Id: 4,
      IsNonEyeExamType: true,
      Name: "Yet Another Exam",
      SequenceNumber: 4,
      Lane: "",
    },
  ],
  SuccessMessage: "Appointment types get successfully",
};

export const AppointmentTypesFormMock: AppointmentTypesFormDTO = {
  name: "",
  backgroundColor: "#afb0b3",
  isVisibleOnWebScheduler: false,
  isNonEyeExamType: false,
  isRevenue: false,
  appointmentTypeStoreExamRoomTypeIds: [],
  sequencenumber: "",
  examTypeids: [],
};

export const ShoulStopOrAlertMock = [
  {
    Id: 1,
    Code: "true",
    Description: "Yes",
  },
  {
    Id: 2,
    Code: "false",
    Description: "No",
  },
];
