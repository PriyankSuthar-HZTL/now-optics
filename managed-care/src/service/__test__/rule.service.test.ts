import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import {
  AddRule,
  DeleteRule,
  GetRuleById,
  GetRulesDataGrid,
  UpdateRule,
} from "../rule.service";

jest.mock("axios");

describe("Rule Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the rule grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const showDeleted = false;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.GET_RULES_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetRulesDataGrid(showDeleted, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { showDeleted: showDeleted, ...expectedParams },
      ...HeaderConfig(),
    });
  });

  it("should make a post request to the rule add", async () => {
    const data = {
      billingStoreInsuranceCarrierRuleTypeId: 7,
      claimTypeId: 154,
      ein: "erer",
      fromDate: "08/01/2023",
      id: 0,
      insuranceCarrierId: 65,
      npiNumber: "eerer",
      storeId: 15011,
      toDate: "08/16/2023",
    };

    const expectedUrl = ManagedCareUrlConstants.ADD_RULE;

    await AddRule(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  it("should make a get request to the rule by id endpoint", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.GET_RULE_BY_ID.replace(
      "{0}",
      id.toString()
    );

    await GetRuleById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a put request to the rule add", async () => {
    const data = {
      billingStoreInsuranceCarrierRuleTypeId: 7,
      claimTypeId: 154,
      ein: "erer",
      fromDate: "08/01/2023",
      id: 0,
      insuranceCarrierId: 65,
      npiNumber: "eerer",
      storeId: 15011,
      toDate: "08/16/2023",
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_RULE;

    await UpdateRule(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.DELETE_RULE.replace(
      "{0}",
      id.toString()
    );

    await DeleteRule(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
