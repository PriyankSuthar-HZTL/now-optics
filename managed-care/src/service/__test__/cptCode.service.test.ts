import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import {
  DeleteCptCode,
  GetCptCodeById,
  GetCptCodeGridData,
  GetCptCodeSelectOptions,
  SaveCPTCode,
  UpdateCPTCode,
} from "../cptCode.service";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { AddBenefitSheet, UpdateBenefitSheet } from "../benefitSheet.service";

jest.mock("axios");

describe("Cpt code Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the cpt code grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.CPT_CODE_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetCptCodeGridData(expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: expectedParams,
      ...HeaderConfig(),
    });
  });

  it("should make a get request to the cpt code by id endpoint", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.CPT_CODE_BY_ID.replace(
      "{0}",
      id.toString()
    );

    await GetCptCodeById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the cpt code dropdown endpoint", async () => {
    const expectedUrl = ManagedCareUrlConstants.CPT_CODE_DROPDOWN_DATA;

    await GetCptCodeSelectOptions();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a post request to the cpt code save", async () => {
    const data = {
      id: 0,
      code: "dsadsad",
      productTypeId: 34,
    };

    const expectedUrl = ManagedCareUrlConstants.SAVE_CPT_CODE;

    await SaveCPTCode(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a put request to the cpt code update", async () => {
    const data = {
      id: 0,
      code: "dsadsad",
      productTypeId: 34,
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_CPT_CODE;

    await UpdateCPTCode(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.DELETE_CPT_CODE.replace(
      "{0}",
      id.toString()
    );

    await DeleteCptCode(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a post request to the benefit sheet add", async () => {
    const data = {
      id: 0,
      insuranceCarrierId: 66,
      insurancePlanId: 19,
      specialInstructions: "sdsd",
      benefitSheetDetails: [
        {
          id: 0,
          description: "Coast to Coast Vision",
          patientOutofPocket: "14",
        },
      ],
    };

    const expectedUrl = ManagedCareUrlConstants.ADD_BENEFIT_SHEET;

    await AddBenefitSheet(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });
  test("should make a put request to the benefit sheet update", async () => {
    const data = {
      id: 0,
      insuranceCarrierId: 66,
      insurancePlanId: 19,
      specialInstructions: "sdsd",
      benefitSheetDetails: [
        {
          id: 0,
          description: "Coast to Coast Vision",
          patientOutofPocket: "14",
        },
      ],
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_BENEFIT_SHEET;

    await UpdateBenefitSheet(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });
});
