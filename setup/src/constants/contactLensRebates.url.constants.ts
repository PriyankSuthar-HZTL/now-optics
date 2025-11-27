export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const contactLensRebatesUrls = {
  // Manufacturer tab
  GET_MANUFACTURER_GRID: BASE_URL_REST_API + "orderSetup/rebateUrl/grid",
  SAVE_REBATE_URL: BASE_URL_REST_API + "orderSetup/rebateUrl",
  GET_MANUFACTURER_DETAILS_BY_ID:
    BASE_URL_REST_API + "orderSetup/rebateUrl/{id}",
  UPDATE_REBATE_URL: BASE_URL_REST_API + "orderSetup/rebateUrl",
  DELETE_REBATE_URL: BASE_URL_REST_API + "orderSetup/rebateUrl/{id}",
  REACTIVATE_REBATE_URL: BASE_URL_REST_API + "orderSetup/rebateUrl/{id}",

  // Available Rebates tab
  GET_AVAILABLE_REBATES_GRID: BASE_URL_REST_API + "orderSetup/clRebate/grid",
  SAVE_AVAILABLE_REBATE: BASE_URL_REST_API + "orderSetup/clRebate",
  GET_AVAILABLE_REBATE_DETAILS_BY_ID:
    BASE_URL_REST_API + "orderSetup/clRebate/{id}",
  UPDATE_AVAILABLE_REBATE: BASE_URL_REST_API + "orderSetup/clRebate",
  DELETE_AVAILABLE_REBATE: BASE_URL_REST_API + "orderSetup/clRebate/{id}",
  REACTIVATE_AVAILABLE_REBATE: BASE_URL_REST_API + "orderSetup/clRebate/{id}",
  GET_PRODUCT_LIST: BASE_URL_REST_API + "orderSetup/clRebate/masterProductSubBrand/{filterText}"
};
