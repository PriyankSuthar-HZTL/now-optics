export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const VirtualOpticianUrls = {
  GET_VO_DISPENSED_ORDERS_TABLE_DATA:
    BASE_URL_REST_API + "order/GetDispensedVoOrders/{0}", // userID
  GET_VO_COMPLETED_ORDERS_TABLE_DATA:
    BASE_URL_REST_API + "order/GetCompletedVoOrders/{0}", //userId
  GET_VO_MESUREMENT_VERIFICAITON_ORDERS_TABLE_DATA:
    BASE_URL_REST_API + "order/GetNewVoOrders/{0}", //{0} , userId
  GET_VO_ORDERS_DETAILS_DATA:
    BASE_URL_REST_API + "order/GetVtoDetails/{0}?userId={1}", //virtual optician queue id, userId.
  GET_VO_ORDERS_DATA_IMAGES:
    BASE_URL_REST_API + "patient/VirtualOptician/Images/{0}?userId={1}", //virtual optician queue id, userId.
  UPDATE_VO_ORDER_MEASUREMENTS: BASE_URL_REST_API + "order/UpdateMeasurements",
  CONFIRM_VO_ORDER: BASE_URL_REST_API + "order/ConfirmVtoOrder/{0}", //VO queue Id
  UPDATE_VTO_FLAG: BASE_URL_REST_API + "order/UpdateVtoFlag/{0}", //VO queue Id
  ADD_PAPER_CAPTURE: BASE_URL_REST_API + "patient/{0}/PatientPaperCapture",
  GET_PAPER_CAPTURE_VO_TOOL_ID:
    BASE_URL_REST_API +
    "mastersetup/configuration/code/VODispensedPaperCaptureSubCategoryCode",
  STORE_LOCATOR_STORE_ID:
    BASE_URL_REST_API + "storesetup/storelocator/store/{0}",
  GET_ORDER_RXINFO_DETAILS: BASE_URL_REST_API + "order/lensometer/{0}", //order number
};
