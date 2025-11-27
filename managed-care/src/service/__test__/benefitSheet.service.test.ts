import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import {
  DeleteBenefitSheet,
  GetBenefitSheetById,
  GetBenefitSheetGridData,
} from "../benefitSheet.service";

jest.mock("axios");

describe("Benefit sheet  Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the benefit sheet grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const showDeleted = false;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.GET_BENEFIT_SHEET_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetBenefitSheetGridData(showDeleted, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { showDeleted: showDeleted, ...expectedParams },
      ...HeaderConfig(),
    });
  });

  it("should make a get request to the benefit sheet by id endpoint", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.GET_BENEFIT_SHEET_BY_ID.replace(
      "{0}",
      id.toString()
    );

    await GetBenefitSheetById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.DELETE_BENEFIT_SHEET.replace(
      "{0}",
      id.toString()
    );

    await DeleteBenefitSheet(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
