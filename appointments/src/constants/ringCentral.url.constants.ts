export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const RingCentralConstants = {
  GET_NOTES_CATEGORY: BASE_URL_REST_API + "mastersetup/patientnotecategory",

  ADD_NEW_NOTE: BASE_URL_REST_API + "patient/Note",
  ADD_RING_CENTRAL_CALL_DATA_REPORT:
    BASE_URL_REST_API + "masterSetup/ringcentralcalldata/event",
};
