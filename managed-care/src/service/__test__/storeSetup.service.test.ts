import axios from "axios";
import { StoreSetupUrlConstants } from "../../constants/managedCare.url.constants";
import { GetAllTaxEntity } from "../storeSetup.service";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";

jest.mock("axios");

describe("Store setup Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the tax entity dropdown endpoint", async () => {
    const expectedUrl = StoreSetupUrlConstants.GET_ALL_TAX_ENTITY;

    await GetAllTaxEntity();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
