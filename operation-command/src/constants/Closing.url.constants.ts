export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const CLOSING = {
  GET_CLOSING_TABLE_DATA: BASE_URL_REST_API + "order/closing/{0}",
  SAVE_CLOSING_TABLE_DATA: BASE_URL_REST_API + "order/closing",
  GET_CLOSING_MRS_CART_COUNT_WITHOUT_PAYMENT:
    BASE_URL_REST_API + "order/closing/mrs/examCartCountWithoutPayment/{0}",
  GET_PAYMENTS_TABLE_DATA:
    BASE_URL_REST_API + "order/closing/paidRefundDetails/{0}/{1}/{2}",
};
