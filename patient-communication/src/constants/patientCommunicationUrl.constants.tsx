export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const PatientCommunicationUrlConstants = {
  GET_DEMOGRAPHICS_TABLE:
    BASE_URL_REST_API + "patCommSetup/Demographics/Grid/{0}",
  GET_MYACCOUNT_TABLE: BASE_URL_REST_API + "patCommSetup/MyAccount/{0}/Grid",
  GET_SCHEDULING_TABLE: BASE_URL_REST_API + "patCommSetup/Scheduling/Grid/{0}",
  GET_ORDER_TABLE: BASE_URL_REST_API + "patCommSetup/Order/{0}/Grid",
  ADD_MYACCOUNT: BASE_URL_REST_API + "patCommSetup/MyAccount",
  ADD_DEMOGRAPHICS: BASE_URL_REST_API + "patCommSetup/Demographics/add",
  ADD_ORDER: BASE_URL_REST_API + "patCommSetup/Order",
  UPDATE_DEMOGRAPHICS: BASE_URL_REST_API + "patCommSetup/Demographics/Update",
  GET_DEMOGRAPHICS_DATA_FOR_EDIT:
    BASE_URL_REST_API + "patCommSetup/Demographics/{0}",
  DELETE_RECORD: BASE_URL_REST_API + "patCommSetup/{0}",
  ADD_SCHEDULING: BASE_URL_REST_API + "patCommSetup/Scheduling/Add",
  GET_ALL_APPOINTMENT_TYPE:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype",
  GET_ALL_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus",
  GET_SCHEDULING_DATA_FOR_EDIT:
    BASE_URL_REST_API + "patCommSetup/Scheduling/{0}",
  SCHEDULING_UPDATE: BASE_URL_REST_API + "patCommSetup/Scheduling/Update",
  GET_MYACCOUNT_DATA_FOR_EDIT: BASE_URL_REST_API + "patCommSetup/MyAccount/{0}",
  UPDATE_MYACCOUNT: BASE_URL_REST_API + "patCommSetup/Myaccount/update",
  GET_ORDER_DATA_FOR_EDIT: BASE_URL_REST_API + "patCommSetup/Order/{0}",
  UPDATE_ORDER: BASE_URL_REST_API + "patCommSetup/Order/update",
  REACTIVE_PATIENT_COMMUNICATION: BASE_URL_REST_API + "patCommSetup/{0}",
  GET_RX_RENEWAL: BASE_URL_REST_API + "patCommSetup/RxRenewal/Grid/{0}",
  ADD_RX_RENEWAL: BASE_URL_REST_API + "patCommSetup/RxRenewal",
  UPDATE_RX_RENEWAL:
    BASE_URL_REST_API + "patCommSetup/PatientCommunicationRxRenewal/update",
  GET_RX_RENEWAL_DATA_FOR_EDIT:
    BASE_URL_REST_API + "patCommSetup/RxRenewal/{0}",
  CCPA_GRID: BASE_URL_REST_API + "patient/ccpa/grid",
  CCPA_GRID_STATUS:
    BASE_URL_REST_API + "/mastersetup/masterlookup/type/CCPAStatusType",
  UPDATE_CCPA_STATUS: BASE_URL_REST_API + "/patient/ccpa",
  CCPA_STATUS_GRID: BASE_URL_REST_API + "patient/ccpa/statusTracking/grid/{0}",
  ADD_NOTE: BASE_URL_REST_API + "/patient/ccpa/note",
  GET_STANTON_ACCESS: BASE_URL_REST_API + "patCommSetup/StantonAccess/Grid/{0}",
  ADD_STANTON_ACCESS: BASE_URL_REST_API + "patCommSetup/StantonAccess",
  UPDATE_STANTON_ACCESS:
    BASE_URL_REST_API + "patCommSetup/StantonAccess/update",
  GET_STANTON_ACCESS_DATA_FOR_EDIT:
    BASE_URL_REST_API + "patCommSetup/StantonAccess/{0}",
  // TODO:  Update the url for the below endpoints ado-643
  GET_EASY_REORDER: BASE_URL_REST_API + "patCommSetup/EasyReorder/Grid/{0}",
  ADD_EASY_REORDER: BASE_URL_REST_API + "patCommSetup/EasyReorder",
  UPDATE_EASY_REORDER:
    BASE_URL_REST_API + "patCommSetup/EasyReorder/Update",
  GET_EASY_REORDER_DATA_FOR_EDIT:
    BASE_URL_REST_API + "patCommSetup/EasyReorder/{0}",
};
