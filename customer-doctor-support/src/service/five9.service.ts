import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { Five9UrlConstants } from "../constants/five9.url.constants";

const MAP_API_KEY = process.env.NEXT_PUBLIC_MAP_SECRET;

const getStoreDataApi = (storeId: string | number, phoneNumber?: string) => {
  let url = Five9UrlConstants.GET_STORE_DATA_URL.replace(`{0}`, `${storeId}`);
  return axios.get(url, {
    headers: HeaderConfig().headers,
    params: { phoneNumber },
  });
};

const getStoreLocatorDataApi = (storeId: string | number) => {
  let url = Five9UrlConstants.GET_STORE_LOCATOR_DATA_URL.replace(
    `{0}`,
    `${Number(storeId)}`
  );
  return axios.get(url, HeaderConfig());
};

const getInsuranceDataApi = (storeId: string | number) => {
  let url = Five9UrlConstants.GET_INSURANCE_DATA_URL.replace(
    `{0}`,
    `${Number(storeId)}`
  );
  return axios.get(url, HeaderConfig());
};

const getZipCodeDataApi = (
  search: string,
  locationData: { lat: string | null; long: string | null } | null = null,
  pageNumber: number = 1
) => {
  let url = Five9UrlConstants.GET_ZIP_CODE_DATA_URL.replace(
    `{0}`,
    `${pageNumber}&pageSize=50`
  ).replace(`{1}`, `${search}`);
  url =
    url +
    `&latitude=${locationData?.lat}&longitude=${locationData?.long}&sortField=Distance&sortDescending=false`;
  return axios.get(url, HeaderConfig());
};

const getPriceListDataApi = () => {
  let url = Five9UrlConstants.GET_PRICE_LIST_DATA_URL;
  return axios.get(url, HeaderConfig());
};

const getOpeningScriptDataApi = (storeId: string | number) => {
  let url = Five9UrlConstants.GET_OPENING_SCRIPT_DATA_URL.replace(
    `{0}`,
    `${Number(storeId)}`
  );
  return axios.get(url, HeaderConfig());
};

const getStoreNoteDataApi = (storeId: string | number) => {
  let url = Five9UrlConstants.GET_STORE_NOTE_DATA_URL.replace(
    `{0}`,
    `${Number(storeId)}`
  );
  return axios.get(url, HeaderConfig());
};

const getPriceListTableDataApi = (storeNumber: string | number) => {
  let url = Five9UrlConstants.GET_STORE_PRICE_LIST_DATA_URL.replace(
    `{0}`,
    `${storeNumber}`
  );
  return axios.get(url, HeaderConfig());
};

export {
  getStoreDataApi,
  getStoreLocatorDataApi,
  getZipCodeDataApi,
  getInsuranceDataApi,
  getOpeningScriptDataApi,
  getStoreNoteDataApi,
  getPriceListDataApi,
  getPriceListTableDataApi,
};
