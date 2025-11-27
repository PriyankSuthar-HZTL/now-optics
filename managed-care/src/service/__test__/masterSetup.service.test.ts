import axios from "axios";
import { MasterSetupUrlConstants } from "../../constants/managedCare.url.constants";
import {
  GetAllCountryCode,
  GetAllMasterLookUpByLookupType,
} from "../masterSetup.service";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";

jest.mock("axios");

describe("Master setup Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the master look up endpoint", async () => {
    const LookupType = "test";

    const expectedUrl =
      MasterSetupUrlConstants.GET_ALL_MASTER_LOOKUP_BY_LOOKUP_TYPE.replace(
        "{0}",
        LookupType
      );

    await GetAllMasterLookUpByLookupType(LookupType);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the country code endpoint", async () => {
    const expectedUrl = MasterSetupUrlConstants.GET_ALL_COUNTRY_CODE;

    await GetAllCountryCode();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
