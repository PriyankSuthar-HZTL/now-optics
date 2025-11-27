import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import {
  AddClaimStatusTrackingRemark,
  GetClaimDetailsGridData,
  GetClaimHcfaPdf,
  GetClaimStatusTrackingGridData,
  GetClaimsGridData,
  UpdateClaimStatus,
} from "../claims.service";
import {
  AddClaimStatusTrackingRemarkPayload,
  UpdateClaimStatusPayload,
} from "../../types/claims.types";

jest.mock("axios");

describe("Benefit sheet  Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it("should make a GET request to the claims grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.GET_CLAIMS_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetClaimsGridData(expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: expectedParams,
      ...HeaderConfig(),
    });
  });

  it("should make a put request to caim status endpoint", async () => {
    const data: UpdateClaimStatusPayload = {
      claimId: 1,
      statusId: 1,
      remark: "test",
      selectedReasonId: null,
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_CLAIM_STATUS;

    await UpdateClaimStatus(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  it("should make a get request to claim hcfa pdf endpoint", async () => {
    const claimId = 1;

    const expectedUrl = ManagedCareUrlConstants.GET_CLAIM_HCFA_PDF.replace(
      "{0}",
      claimId?.toString()
    );

    await GetClaimHcfaPdf(claimId);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a GET request to the claims details grid endpoint", async () => {
    const claimId = 1;
    const page = 1;
    const rowsPerPage = 10;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl =
      ManagedCareUrlConstants.GET_CLAIM_DETAILS_GRID_DATA.replace(
        "{0}",
        claimId?.toString()
      );

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetClaimDetailsGridData(claimId, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: expectedParams,
      ...HeaderConfig(),
    });
  });

  it("should make a GET request to the claims status tracking grid endpoint", async () => {
    const claimId = 1;
    const page = 1;
    const rowsPerPage = 10;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl =
      ManagedCareUrlConstants.GET_CLAIM_STATUS_TRACKING_GRID_DATA.replace(
        "{0}",
        claimId?.toString()
      );

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetClaimStatusTrackingGridData(claimId, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: expectedParams,
      ...HeaderConfig(),
    });
  });

  it("should make a post request to caim status add remark endpoint", async () => {
    const data: AddClaimStatusTrackingRemarkPayload = {
      claimId: 1,
      remark: "test",
    };

    const expectedUrl =
      ManagedCareUrlConstants.ADD_CLAIM_STATUS_TRACKING_ADD_REMARK;

    await AddClaimStatusTrackingRemark(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });
});
