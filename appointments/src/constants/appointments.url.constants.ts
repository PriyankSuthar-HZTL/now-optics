export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const AppintmentsUrlConstants = {
  // Doctor scheduler related urls
  GET_CLINICAL_SCHEDULE_URL: BASE_URL_REST_API + "ClinicalSchedule/Store/{0}", //StoreId
  ADD_CLINICAL_SCHEDULE_URL: BASE_URL_REST_API + "ClinicalSchedule/Save",
  EDIT_CLINICAL_SCHEDULE_URL: BASE_URL_REST_API + "ClinicalSchedule/Save",
  CANCEL_CLINICAL_SCHEDULE_URL: BASE_URL_REST_API + "ClinicalSchedule/Cancel", //clinicalSchWorkDayId, isBatchCancel, CancelReasonId
  GET_ALL_VIRTUAL_OPTICIONS_BY_STORE_ID:
    BASE_URL_REST_API + "usersetup/store/{0}/virtualopticians", //StoreId
  GET_ALL_DOCTORS_BY_STORE_ID:
    BASE_URL_REST_API + "usersetup/store/{0}/doctors", //StoreId
  GET_ALL_MASTER_LOOKUP_BY_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}", //type
  GET_MASTER_SETUP_CONFIG_BY_CONFIG_CODE:
    BASE_URL_REST_API + "mastersetup/configuration/code/{0}", //Code
  GET_STORES_FOR_DOCTORS_VO: BASE_URL_REST_API + "usersetup/store/{0}", //doctors/vo user Id
  GET_DISTRICTS_FOR_DOCTORS_VO: BASE_URL_REST_API + "usersetup/district/{0}", //doctors/vo user Id
  GET_STORE: BASE_URL_REST_API + "storesetup/Store/",
  GET_CLINICAL_SCHEDULER_REPORT:
    BASE_URL_REST_API + "ClinicalSchedule/ClinicalScheduleReport",
  GET_EMPLOYEES_FOR_CLINICAL_SCHEDULER_REPORT:
    BASE_URL_REST_API + "usersetup/store/doctorsVo",

  // Appointments for patient scheduler related urls
  GET_APPOINTMENT_DAY_SUMMARY_URL:
    BASE_URL_REST_API + "Appointment/store/{0}/daySummary/{1}",
  GET_PATIENT_CHECKIN_GRID:
    BASE_URL_REST_API + "Appointment/store/{0}/CheckIn/grid",
  GET_PENDING_RESCHEDULE_GRID:
    BASE_URL_REST_API + "Appointment/store/{0}/PendingReschedule/grid",
  GET_ALL_APPOINTMENTS_BY_DATE:
    BASE_URL_REST_API + "Appointment/pos/store/{0}/{1}", //storeId, date: yyyy-mm-dd;
  CHANGE_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "Appointment/{0}/changeAppointmentStatus/{1}", //appointementId, appointmentStatusId
  GET_APPOINTMENT_STATUS_LIST:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus",

  GET_APPOINTMENT_STATUSES_MANUAL:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus/manual",

  GET_APPOINTMENT_HISTORY: BASE_URL_REST_API + "Appointment/{0}/Journal/grid",

  GET_ALL_APPOINTMENT_TYPES_AS_PER_LANE_TYPE:
    BASE_URL_REST_API + "SchedulerSetup/appointmentTypePerLane/{0}", //laneID
  CREATE_APPOINTMENT_RESERVATION: BASE_URL_REST_API + "Appointment/reserveSlot",
  DELETE_APPOINTMENT_RESERVATION:
    BASE_URL_REST_API + "Appointment/reservation/{0}", //reservation Id
  GET_APPOINTMENT_BY_ID: BASE_URL_REST_API + "Appointment/{0}", //Appointment Id
  CREATE_POS_APPOINTMENT: BASE_URL_REST_API + "Appointment/Pos",
  EDIT_APPOINTMENT: BASE_URL_REST_API + "Appointment/Pos/{0}", //Appointment Id
  SEND_EMAIL_CONFIRMATION:
    BASE_URL_REST_API +
    "patCommSetup/MyAccount/SendAppointmentEmailConfirmation/{0}", //Appointment Id
  GET_NOTES_WITH_DOCTORS_INFO:
    BASE_URL_REST_API + "Appointment/pos/store/{0}/{1}/NoteWithDoctorInfo", //storeId, date ("2023-09-27")
  //Scheduler Setup
  GET_ALL_EXAM_TYPES: BASE_URL_REST_API + "SchedulerSetup/appointmenttype",
  GET_ALL_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus",

  STORE_LOCATOR_STORE_ID:
    BASE_URL_REST_API + "storesetup/storelocator/{0}?Date={1}",

  GET_STORE_BY_STORE_NUMBER: BASE_URL_REST_API + "storesetup/Store/{0}",

  GET_PATIENT_APPOINTMENTS_BY_DATE:
    BASE_URL_REST_API + "appointment/Patient/{0}/Date/{1}", //2023-10-20
  GET_DOCTORS_AVAILABILITY_BY_DATE:
    BASE_URL_REST_API + "clinicalschedule/store/doctorSchedule",
};
