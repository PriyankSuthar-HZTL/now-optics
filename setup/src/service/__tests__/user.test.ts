import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { GetAllUserSetupDataWithGrid } from "../../service/user.service";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

jest.mock("axios");
describe("Device Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllUserSetupData", () => {
    test("should make a GET request to get users", async () => {
      const page = 1;
      const rowsPerPage = 5;
      const showDeleted = false;
      const orderBy = "Id";
      const order = "asc";

      const expectedUrl = SetupUrlConstants.GET_ALL_USER_SETUP_USER_TABLE_WITH_GRID;
      const expectedParams: TableQueryParamsDTO = tableQueryParams(
        page,
        rowsPerPage,
        order,
        orderBy
      );
      await GetAllUserSetupDataWithGrid(showDeleted, expectedParams);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
        params: { showDeleted: showDeleted, ...expectedParams },
        ...HeaderConfig(),
      });
    });
  });
});
