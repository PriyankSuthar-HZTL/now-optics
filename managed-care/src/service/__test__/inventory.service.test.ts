import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { GetProductTypeSelectOptions } from "../inventory.service";

jest.mock("axios");

describe("inventory Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the product type dropdown endpoint", async () => {
    const expectedUrl = ManagedCareUrlConstants.GET_PRODUCT_TYPE_SELECT_OPTIONS;

    await GetProductTypeSelectOptions();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
