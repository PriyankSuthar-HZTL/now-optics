import axios from "axios";
import {
  addToCartPatient,
  deleteCartItemPatient,
  getPatientCartDetails,
} from "../cart.service";
import { cartUrlConstants } from "@/constants/cart.url.constants";

jest.mock("axios");

describe("cart Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("post to the cart", () => {
    test("Should make a POST request to the cart", async () => {
      const expectedUrl = cartUrlConstants.ADD_TO_CART_PATIENT;
      await addToCartPatient();
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });

  describe("delete particular item", () => {
    test("Should make a DELETE call to delete the cart item", async () => {
      const expectedUrl = cartUrlConstants.DELETE_CART_ITEM_PATIENT;
      await deleteCartItemPatient(
        "39",
        "59e798df-a3c2-4912-93f2-19649723fe1e",
        41
      );
      expect(axios.delete).toHaveBeenCalledTimes(1);
    });
  });

  describe("get cart items", () => {
    test("Should make a GET request to get the cart items", async () => {
      const expectedUrl = cartUrlConstants.GET_CUSTOMER_CART_DETAIL;
      await getPatientCartDetails("");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });
});
