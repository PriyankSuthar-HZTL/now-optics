import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import {
  AddRuleType,
  DeleteRuleType,
  GetRuleTypeById,
  GetRuleTypesDataGrid,
  GetRuleTypesDropdownData,
  UpdateRuleType,
} from "../ruleType.service";
import { RuleTypePayload } from "../../types/ruleType.types";

jest.mock("axios");

describe("Rule Type Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it("should make a GET request to the rule Type grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const showDeleted = false;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.GET_RULE_TYPES_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetRuleTypesDataGrid(showDeleted, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { showDeleted: showDeleted, ...expectedParams },
      ...HeaderConfig(),
    });
  });

  it("should make a get request to the rule type by id endpoint", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.GET_RULE_TYPE_BY_ID.replace(
      "{0}",
      id.toString()
    );

    await GetRuleTypeById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the rule type dropdown endpoint", async () => {
    const expectedUrl = ManagedCareUrlConstants.GET_RULE_TYPE_DROPDOWN_DATA;

    await GetRuleTypesDropdownData();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.DELETE_RULE_TYPE.replace(
      "{0}",
      id.toString()
    );

    await DeleteRuleType(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a post request to the rule type add", async () => {
    const data: RuleTypePayload = {
      id: 0,
      name: "string",
      eyeExamRenderingNpiId: 0,
      eyeExamTaxId: 0,
      eyeExamBillingNpiId: 0,
      materialRenderingNpiId: 0,
      materialTaxId: 0,
      materialBillingNpiId: 0,
    };

    const expectedUrl = ManagedCareUrlConstants.ADD_RULE_TYPE;

    await AddRuleType(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  it("should make a put request to the rule type add", async () => {
    const data: RuleTypePayload = {
      id: 1,
      name: "string",
      eyeExamRenderingNpiId: 0,
      eyeExamTaxId: 0,
      eyeExamBillingNpiId: 0,
      materialRenderingNpiId: 0,
      materialTaxId: 0,
      materialBillingNpiId: 0,
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_RULE_TYPE;

    await UpdateRuleType(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });
});
