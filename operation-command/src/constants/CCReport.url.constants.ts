export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const CC_REPORT_URL_CONSTANTS = {
  GET_CC_REPORT_GRID_DATA:
    BASE_URL_REST_API + "order/CashCollection/{0}/external/Grid",
  GET_CC_REPORT_NESTED_TABLE_DATA:
    BASE_URL_REST_API + "order/CashCollection/{0}/Grid",
};
