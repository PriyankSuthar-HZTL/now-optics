

export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const StagingBinViewUrlConstants = {
  GET_STAGING_BIN: BASE_URL_REST_API + "order/stagingbin/grid",
  ADD_STAGING_BIN: BASE_URL_REST_API + "/order/stagingbin",
  DELETE_STAGING_BIN: BASE_URL_REST_API + "order/stagingbin",
};
