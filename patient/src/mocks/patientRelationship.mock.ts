import { PatientDatatype } from "@/types/Patient.types";

export const addRelationCreatePatientMock: PatientDatatype = {
  Id: Math.random(),
  FirstName: "Create Patient",
  LastName: "",
  Dob: "",
  PhoneNumber: {
    IsdCode: "",
    PhoneNumber: "",
  },
  Email: "",
};
