const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const PENDING_WEB_URL_CONSTANTS = {
  GET_PENDING_WEB_ORDERS: BASE_URL_REST_API + "order/pendingWebOrder/grid",
  SAVE_APPROVE_OR_REJECT_RX:
    BASE_URL_REST_API + "order/pendingWebOrder/Order/Update",
};
