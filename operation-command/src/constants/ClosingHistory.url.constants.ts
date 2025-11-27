export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const CLOSING_HISTORY = {
  GET_CLOSING_HISTORY_TABLE_DATA: BASE_URL_REST_API + "order/closing/{0}/{1}",
  GET_STORE_LIST: BASE_URL_REST_API + "storesetup/store/{0}",
  GET_CLOSING_DETAILS: BASE_URL_REST_API + "order/closing/details/{0}",
};
