export const PendingRescheduleConstants = {
  PENDING_RESCHEDULE: "Pending Reschedule",
  STORE_NAME: "Store Name:",
  STORE_ID: "Store Number:",
  TODAY: "Today",

  HEADINGS: [
    {
      id: "AppointmentTime",
      name: "Appointment Time",
      isSort: true,
      isFilter: false,
    },
    {
      id: "PatientName",
      name: "Patient Name",
      isSort: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "Reference",
      name: "Reference",
      isSort: true,
      isFilter: false,
    },
    {
      id: "PhoneNumber",
      name: "Phone Number",
      isSort: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "AppointmentType",
      name: "Appointment Type",
      isSort: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "OnSiteDoctor",
      name: "On-Site Doctor",
      isSort: false,
      isFilter: true,
      type: "boolean",
    },
    {
      id: "ReasonForInHouseDoctorVisit",
      name: "Reason for In-House Doctor Visit",
      isSort: true,
      isFilter: false,
    },
    {
      id: "",
      name: "Action",
      isSort: false,
    },
  ],
  CHANGE_STORE: "Change Store",
};
