import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import {
  GetBillingClaimStatusDropdownData,
} from "../billingClaimStatus.service";

jest.mock("axios");

describe("Benefit sheet  Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it("should make a GET request to the billing claim status dropdown", async () => {
    const expectedUrl =
      ManagedCareUrlConstants.GET_BILLING_CLAIM_STATUS_DROPDOWN_DATA;

    await GetBillingClaimStatusDropdownData();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      ...HeaderConfig(),
    });
  });
});
