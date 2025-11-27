import axios from "axios";
import {
  getLensSelectionData,
  getPaymentToken,
  getProductDetail,
  submitOrder,
} from "../order.service";
import { OrderUrlConstants } from "@/constants/order.url.constants";
import { USER_TYPE } from "@root/host/src/constants/common.constants";

jest.mock("axios");

describe("order Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("get payment token", () => {
    test("Should make a GET request to get payment token for patient", async () => {
      const expectedUrl = OrderUrlConstants.GET_PATIENT_ORDER_PAYMENT_TOKEN;
      await getPaymentToken(USER_TYPE.PATIENT);
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });

  describe("get product detail", () => {
    test("Should make a GET request to get the product detail", async () => {
      const expectedUrl = OrderUrlConstants.GET_PRODUCT_DETAIL;
      await getProductDetail("2013003");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });

  describe("submit order", () => {
    test("Should make a POST request to submit order", async () => {
      const expectedUrl = OrderUrlConstants.SUBMIT_ORDER;
      await submitOrder({});
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });

  describe("get lens selection data", () => {
    test("should make a GET request to get selecting lens data", async () => {
      const expectedUrl = OrderUrlConstants.GET_LENS_SELECTION_URL;
      await getLensSelectionData("");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });
});
