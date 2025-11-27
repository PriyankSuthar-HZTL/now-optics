export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const RX_URL_CONSTANTS = {
  SAVE_RX_ASSOCIATE: BASE_URL_REST_API + "patient/prescriptions",
  GET_RX_BY_ID_ASSOCIATE: BASE_URL_REST_API + "patient/prescriptions/{0}",
  UPDATE_RX_ASSOCIATE: BASE_URL_REST_API + "patient/prescriptions",
  ATTACH_RX_TO_CART:
    BASE_URL_REST_API + "order/cart/attachPrescription/{0}/{1}",
  SAVE_RX_PATIENT: BASE_URL_REST_API + "patient/Customer/prescriptions",
  GET_RX_BY_ID_PATIENT:
    BASE_URL_REST_API + "patient/Customer/prescriptions/{0}",
  UPDATE_RX_PATIENT: BASE_URL_REST_API + "patient/Customer/prescriptions",
  // update url
  GET_VARIANT_ID_IN_CASE_OF_CONTACT_RX:
    BASE_URL_REST_API + "order/cart/CheckProductVariantAvailabilityForClOrder",
  VIEW_CUSTOMER_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/Customer/PatientPaperCapture/{0}",
  VIEW_ASSOCIATE_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/{0}/PatientPaperCapture/{1}",
  UPDATE_CUSTOMER_RX: BASE_URL_REST_API + "patient/Customer/prescriptions",
  UPDATE_PRESCRIPTION: BASE_URL_REST_API + "patient/prescriptions",
  GET_GUEST_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/PatientPaperCapture/Anonymous/{0}",
};
