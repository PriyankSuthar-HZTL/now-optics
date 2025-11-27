import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { GetAllStoreDeviceWithGrid } from "../../service/device.service";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

jest.mock("axios");
describe("Device Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllDevice", () => {
    test("should make a GET request to get devices", async () => {
      const page = 1;
      const rowsPerPage = 5;
      const orderBy = "Id";
      const order = "asc";

      const expectedUrl = SetupUrlConstants.GET_ALL_STORE_DEVICE_WITH_GRID;
      const expectedParams: TableQueryParamsDTO = tableQueryParams(
        page,
        rowsPerPage,
        order,
        orderBy
      );
      await GetAllStoreDeviceWithGrid(expectedParams);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
        params: { ...expectedParams },
        ...HeaderConfig(),
      });
    });
  });
});
