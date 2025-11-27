import { BASE_API_URL } from "@root/host/src/constants/intake.url.constants";

export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const GuidedAgentUrlConstants = {
  BASIC_SEARCH: BASE_URL_REST_API + "patient/Search/{0}",
  EVENT_CREATE: BASE_URL_REST_API + "mastersetup/createevent",
  GET_EVENT_NOTIFICATION:
    BASE_URL_REST_API + "notification/negotiateguidedsaleconnection?userId=",
  GET_COMMUNICATION_DETAILS: BASE_URL_REST_API + "mastersetup/GetAcsIdentifier",
  GET_PATIENT_TOKEN_DETAILS: BASE_URL_REST_API + "mastersetup/GetAcsTokenForIdentity?acsIdentifier={0}",
  GET_FH_DATA: "/api/vo-tool/fh",
  GET_PD_DATA: "/api/vo-tool/pd",
  START_CALL_RECORDING:
    "/api/azure-communication-details/recordings?call_id={0}",
  STOP_CALL_RECORDING:
    "/api/azure-communication-details/recordings?recording_id={0}",
  SAVE_ACS_IDENTIFIER_AGENT: BASE_URL_REST_API + "/usersetup/SaveAscIdentifier",
  GET_ACS_IDENTIFIER_AGENT: BASE_API_URL + "/usersetup/GetUserAscIdentifier",
  GET_ACS_IDENTIFIER_PATIENT: BASE_API_URL + "/patient/GetPatientAscIdentifier",
  GET_PATIENT_OVERVIEW: BASE_URL_REST_API + "patient/{0}/Overview",
  GET_PROFILE_PICTURE:
    BASE_URL_REST_API + "patient/Customer/{0}/ProfilePicture"
};