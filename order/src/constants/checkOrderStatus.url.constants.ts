

export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const checkOrderStatusUrlConstants = {
  GET_LATEST_ORDER_STATUS: BASE_URL_REST_API + "order/closing/status/{0}/{1}",
  GET_STORE_DETAILS: BASE_URL_REST_API + "storesetup/storelocator/{0}",
};
