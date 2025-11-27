export const Permission = {
  // User permission required.
  GET_POS_APPOINTMENTS: "Scheduler_GetDataToLoadPosScheduler",
  CREATE_POS_APPOINTMENT: "Scheduler_CreatePosAppointment",
  EDIT_POS_APPOINTMENT: "Scheduler_EditPosAppointment",
  CREATE_APPOINTMENT_RESERVATION: "Scheduler_CreateAppointmentReservation",
  DELETE_APPOINTMENT_RESERVATION: "Scheduler_DeleteAppointmentReservation",
  GET_APPOINTMENTS_DAY_SUMMARY:
    "Scheduler_Appointment_GetAppointmentDaySummary",
  GET_APPOINTMENT_BY_ID: "Scheduler_Appointment_GetAppointmentById",
  GET_PATIENT_CHECKIN_GRID: "Scheduler_GetCheckInDetails",
  GET_PENDING_RESCHEDULE_GRID: "Scheduler_GetPendingRescheduleAppointment",
  CHANGE_APPOINTMENT_STATUS: "Scheduler_ChangeAppointmentStatus",
  GET_APPOINTMENT_HISTORY: "PatientFile_GetAppointmentJournal",
  GET_NOTES_WITH_DOCTORS_INFO: "Scheduler_GetStoreNotesWithDoctorInfo",
  GET_PATIENT_APPOINTMENTS_BY_DATE: "Scheduler_GetPatientAppointmentsForDate",

  // Anonymous api's
  GET_APPOINTMENT_STATUSES_MANUAL:
    "SchedulerSetup_GetAllAppointmentStatusManual",
  GET_ALL_APPOINTMENT_TYPES_AS_PER_LANE_TYPE:
    "SchedulerSetup_GetAllAppointmentTypesAsPerLaneType",
  SEND_EMAIL_CONFIRMATION:
    "PatientCommunicationSetup_SendAppointmentEmailConfirmation",
  GET_ALL_EXAM_TYPES: "SchedulerSetup_GetAllAppointmentTypes",
  GET_ALL_APPOINTMENT_STATUS: "SchedulerSetup_GetAllAppointmentStatus",
  STORE_LOCATOR_STORE_ID: "Home_GetStoreDetails",
  GET_STORE_BY_STORE_NUMBER: "Home_GetStoresByStoreNumber",

  WALK_IN: {
    GET_WALKIN_NEXT_SLOT: "Scheduler_GetNextSlotForWalkinPatient",
    CREATE_WALKIN_RESERVATION: "Scheduler_GetNextSlotForWalkinPatient",
    CREATE_WALKIN_APPOINTMENT: "Scheduler_CreateWalkinAppointment",
  },
};
