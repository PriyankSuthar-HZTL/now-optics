export const SchedulerComponentConstants = {
  resources: [
    {
      name: "Appointment Type",
      data: [
        { text: "REMOTE", value: "remote" },
        { text: "ON-SITE", value: "on-site" },
        { text: "OTHER", value: "other" },
      ],
      field: "appintmentType",
      valueField: "value",
      textField: "text",
      colorField: "color",
    },
    {
      name: "Double Book",
      data: [
        { text: "FIRST", value: "first" },
        { text: "SECOND", value: "second" },
      ],
      field: "doubleBook",
      valueField: "value",
      textField: "text",
      colorField: "color",
    },
  ],

  group: {
    resources: ["Exam Rooms"],
    orientation: "horizontal",
  },

  numberOfDays: 1,
  slotDuration: 15,
  slotDivisions: 1,
  startTime: "09:00",
  endTime: "19:00",
  workDayStart: "09:00",
  workDayEnd: "19:00",

  // Walking scheudler constants
  SCHEDULE_WALK_IN_APPOINTMENT: "Schedule Walk-in Appointment",
  BOOK_APPOINTMENT: "Book Appointment",
  RESCHEDULE_APPOINTMENT: "Reschedule Appointment",
  storeName: "Store Name: ",
  storeNameValue: "Mishwaka",
  storeNumber: "Store Number: ",
  storeIdValue: "#1234",
  changeStore: "Change Store",
  searchPatient: "Search Patient",
  searchPatientTabIndex: 0,
  searchPatientPlaceHolder: "First name, last name, DOB, Phone, or Patient ID",

  appointmentDetails: "Appointment Details",
  appointmentDetailsTabIndex: 1,
  walkinTabPanelId: "walkin-appointment-tabpanel",
  walkinTabPanelRole: "tabPanel",
  walkinTabsPanelAriaLabelBy: "walkin-appointment-tabpanel",
  walkinTabId: "walkin-appointment-tab",
  ariaControls: "aria-controls",

  FULL_DAY: 0,
  MORNING: 1,
  AFTERNOON: 2,
  EVENING: 3,

  NO_PATIENT_FOUND:
    "No patient found with the search criteria. Try with other keywords.",
  CREATE_NEW: "CREATE NEW",
  EDIT_APPOINTMENT: "Edit appointment",

  SELECT_AN_PATIENT_ERROR:
    "Please choose a patient to proceed to the appointment details form.",
  MIN_WIDTH_OF_APPOINTMET: 120,
};
