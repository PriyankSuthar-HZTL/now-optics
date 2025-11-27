import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { GetDistributionCenterGrid } from "../distribution.service";

jest.mock("axios");
describe("Distribution Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllDistribution", () => {
    test("should make a GET request to get all distribution", async () => {
      const page = 1;
      const rowsPerPage = 5;
      const orderBy = "Id";
      const order = "asc";

      const expectedUrl = SetupUrlConstants.GET_DISTRIBUTION_GRID;
      const expectedParams: TableQueryParamsDTO = tableQueryParams(
        page,
        rowsPerPage,
        order,
        orderBy
      );
      const showDeleted = true;
      const filters = "";
      await GetDistributionCenterGrid(expectedParams, showDeleted, filters);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
        params: { ...expectedParams, showDeleted, filters },
        ...HeaderConfig(),
      });
    });
  });
});