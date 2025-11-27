import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { GetAllStoresWithGrid } from "../../service/store.service";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

jest.mock("axios");
describe("Store Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllStores", () => {
    test("should make a GET request to get stores", async () => {
      const page = 1;
      const rowsPerPage = 5;
      const orderBy = "Id";
      const order = "asc";
      const showDeleted = false;

      const expectedUrl = SetupUrlConstants.GET_ALL_STORE_WITH_GRID;
      const expectedParams: TableQueryParamsDTO = tableQueryParams(
        page,
        rowsPerPage,
        order,
        orderBy
      );
      await GetAllStoresWithGrid(showDeleted, expectedParams);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
        params: { showDeleted: showDeleted, ...expectedParams },
        ...HeaderConfig(),
      });
    });
  });
});
