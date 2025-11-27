export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const Five9UrlConstants = {
  GET_STORE_DATA_URL: BASE_URL_REST_API + "storesetup/Store/{0}" ,
  GET_INSURANCE_DATA_URL: BASE_URL_REST_API + "managedcareSetup/insuranceCarrier/store/{0}",
  GET_STORE_LOCATOR_DATA_URL: BASE_URL_REST_API + "storesetup/storelocator/{0}",
  GET_ZIP_CODE_DATA_URL: BASE_URL_REST_API + "storesetup/storelocator/grid?pageNumber={0}&search={1}",
  GET_OPENING_SCRIPT_DATA_URL: BASE_URL_REST_API + "storesetup/storelocator/five9script/{0}",
  GET_STORE_NOTE_DATA_URL: BASE_URL_REST_API + "storesetup/store/storenote/{0}",
  GET_PRICE_LIST_DATA_URL: BASE_URL_REST_API + "mastersetup/configuration/code/Five9PricingUrl",
  GET_STORE_PRICE_LIST_DATA_URL: BASE_URL_REST_API + "storesetup/fiveNinePrice?storeNumber={0}",
};
