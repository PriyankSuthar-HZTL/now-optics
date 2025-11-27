export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const ExchangeMenuUrlConstants = {
  GET_REMAKE_REASON:
    BASE_URL_REST_API + "orderSetup/remakereason/remaketype/{0}",
  GET_PRODUCT_TYPE: BASE_URL_REST_API + "orderSetup/productTypeDropdown",
  GET_BARCODE:
    BASE_URL_REST_API + "inventory/products/productType/{0}/true/{1}",
  GET_PRESCRIPTION:
    BASE_URL_REST_API + "patient/{0}/prescriptions/{1}/{2}/Grid",
  GET_PAITIENT_ORDER_FRAME: BASE_URL_REST_API + "order/searchPsf/{0}",
  GET_RAMEAKE_EXCHANGE: BASE_URL_REST_API + "order/remakeexchange/{0}",
  PUT_ISHOLD_UNHOLD: BASE_URL_REST_API + "order/cart/{0}/{1}",
  VIEW_ASSOCIATE_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/{0}/PatientPaperCapture/{1}",
};
