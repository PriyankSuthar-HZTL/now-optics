export const AppointmentsDetailsConstants = {
  patientName: "Patient Name",
  reference: "Reference",
  patientAge: "Patient Age",
  phoneNumber: "Phone Number",
  appointmentDateTime: "Appointment Date and Time",
  appointmentType: "Appointment Type *",
  onSiteDoctor: "On-Site Doctor Required*",
  reasonForInHouseVisit: "Reason for on-site doctor visit",
  specialNeeds: "Special Needs",
  note: "Note",
  NOTE_MAX_LENGTH: 2000,
  callReference: "Call Reference #",
  confirm: "CONFIRM",
  ONSITE_DOCTOR_NOTE:
    "Ensure the patient needs to see an on-site doctor, and enter valid reason.",
};

export const OnSiteDoctorRequired = [
  {
    value: 0,
    name: "No",
  },
  {
    value: 1,
    name: "Yes",
  },
];
