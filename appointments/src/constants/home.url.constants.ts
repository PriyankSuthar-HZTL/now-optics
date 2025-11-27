export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const HomeUrlConstants = {
  STORE_LOCATOR_STORE_ID:
    BASE_URL_REST_API + "storesetup/storelocator/{0}?Date={1}",
  STORE_LOCATOR_STORE_NAME:
    BASE_URL_REST_API +
    "storesetup/storelocator/workingHours/storename/{0}?Date={1}&locationPageName={2}",
  STORE_LOCATOR_GRID_PUBLIC:
    BASE_URL_REST_API + "storesetup/storelocator/grid?pageNumber={0}",
  STORE_WORKING_HOUR:
    BASE_URL_REST_API +
    "storesetup/storelocator/{0}/workinghours?currentDate={1}",
  STORE_LOCATOR_GRID_AUTHENTICATED:
    BASE_URL_REST_API + "storesetup/user/store/grid?pageNumber={0}",
  STORE_LOCATOR_CONTENT:
    BASE_URL_REST_API +
    "storesetup/storelocator/locationPage/storename/{0}?locationPageName={1}",
  SCHEDULER_SCREATE_APPOINTMENT_RESERVATION:
    BASE_URL_REST_API + "appointment/customer/reserveSlot",
  SCHEDULER_SETUP_VISIBLE_APPOINTMENT_TYPE_WEB:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype/web",
  PATIENT_WEB_SEARCH: BASE_URL_REST_API + "patient/web/search",
  SCHEDULER_GET_SLOTS_FOR_WEBSCHEDULER: BASE_URL_REST_API + "appointment/web",
  BOOK_APPOINTMENT: BASE_URL_REST_API + "appointment/customer",
  UPDATE_APPOINTMENT: BASE_URL_REST_API + "appointment/web/",
  UPDATE_APPOINTMENT_FOR_ANONYMOUS_USER:
    BASE_URL_REST_API + "appointment/customer/edit/",
  CREATE_NEW_PATIENT: BASE_URL_REST_API + "patient/customer/add",
  HOME_PAGE_DATA:
    BASE_URL_REST_API + "storesetup/brand/page/StantonOptical/Home",
  GET_APPOINTMENT_DETAILS: BASE_URL_REST_API + "appointment/customer/",
  GET_TABLET_CHECKIN_GRID:
    BASE_URL_REST_API + "Appointment/store/{0}/tabletCheckIn/grid",
  UPDATE_TABLET_CHECKIN_APPOINTMENT:
    BASE_URL_REST_API + "Appointment/{0}/changeAppointmentStatus/{1}",
  UPDATE_TABLET_CHECKIN_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "Appointment/{0}/ChangeApptStatusFromTabletCheckIn/{1}",
  GET_MY_ACCOUNT_PROFILE: BASE_URL_REST_API + "patient/Customer/{0}",
  UPDATE_PATIENT_DETAILS: BASE_URL_REST_API + "patient/Customer",
  UPDATE_PATIENT_DETAILS_GUEST:
    BASE_URL_REST_API + "patient/MedicalForm/Update",
  GET_NEXT_SLOT_PATIENT_SELF_CHECK_IN:
    BASE_URL_REST_API + "Appointment/slot/walkin",
  CREATE_RESERVATION_SELF_CHECK_IN_SLOT:
    BASE_URL_REST_API + "Appointment/reserveWalkinSlot",
  CREATE_APPOINTMENT_SELF_CHECK_IN: BASE_URL_REST_API + "Appointment/walkin",
  GET_RELATED_PATIENT_LIST:
    BASE_URL_REST_API + "patient/Customer/GetPatientWithSameNumber",
};
