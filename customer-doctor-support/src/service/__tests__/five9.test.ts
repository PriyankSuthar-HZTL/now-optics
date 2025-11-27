import axios from "axios";
import {
  getStoreDataApi,
  getStoreLocatorDataApi,
  getZipCodeDataApi,
  getOpeningScriptDataApi,
  getInsuranceDataApi,
  getStoreNoteDataApi,
} from "../five9.service";
import { Five9UrlConstants } from "../../constants/five9.url.constants";
import { HeaderConfig } from "../../../../host/src/config/headerConfig";

jest.mock("axios");

describe("five9 service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("getStoreDataApi", () => {
    test("should make a GET request to the getStoreData", async () => {
      const storeID = "0001";
      const expectedUrl = Five9UrlConstants.GET_STORE_DATA_URL.replace(
        "{0}",
        storeID
      );

      await getStoreDataApi(storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getStoreLocatorDataApi", () => {
    test("should make a GET request to the getStoreLocatorDataApi", async () => {
      const storeID = "1";
      const expectedUrl = Five9UrlConstants.GET_STORE_LOCATOR_DATA_URL.replace(
        "{0}",
        storeID
      );

      await getStoreLocatorDataApi(storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getZipCodeDataApi", () => {
    test("should make a GET request to the getZipCodeDataApi", async () => {
      const storeID = 1;
      const zipCode = "440017";
      const expectedUrl = Five9UrlConstants.GET_ZIP_CODE_DATA_URL.replace(
        `{0}`,
        `${storeID}`
      ).replace(`{1}`, `${zipCode}`);

      await getZipCodeDataApi(zipCode, storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getOpeningScriptDataApi", () => {
    test("should make a GET request to the getOpeningScriptDataApi", async () => {
      const storeID = "1";
      const expectedUrl = Five9UrlConstants.GET_OPENING_SCRIPT_DATA_URL.replace(
        "{0}",
        storeID
      );

      await getOpeningScriptDataApi(storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getInsuranceDataApi", () => {
    test("should make a GET request to the   getInsuranceDataApi", async () => {
      const storeID = "1";
      const expectedUrl = Five9UrlConstants.GET_INSURANCE_DATA_URL.replace(
        "{0}",
        storeID
      );

      await getInsuranceDataApi(storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getStoreNoteDataApi", () => {
    test("should make a GET request to the   getStoreNoteDataApi", async () => {
      const storeID = "1";
      const expectedUrl = Five9UrlConstants.GET_STORE_NOTE_DATA_URL.replace(
        "{0}",
        storeID
      );

      await getStoreNoteDataApi(storeID);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });
});