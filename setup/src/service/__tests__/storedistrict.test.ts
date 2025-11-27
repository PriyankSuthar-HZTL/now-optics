import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  GetAllStoreDistrictWithGrid,
  DeleteStoreDistrict,
  RestoreStoreDistrict
} from "../../service/storedistrict.service";

jest.mock("axios");
describe("Store District Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the store district grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 5;
    const orderBy = "Id";
    const order = "asc";
    const showDeleted = false;

    const expectedUrl = SetupUrlConstants.GET_ALL_STORE_DISTRICT_WITH_GRID;
    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );
    await GetAllStoreDistrictWithGrid(showDeleted, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { showDeleted: showDeleted, ...expectedParams },
      ...HeaderConfig(),
    });
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = 
    SetupUrlConstants.REMOVE_STORE_DISTRICT.replace(
      "{0}",
      id.toString()
    );

    await DeleteStoreDistrict(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a restore request to the store district save", async () => {
    const id = 1;
    const expectedUrl = SetupUrlConstants.RESTORE_STORE_DISTRICT.replace(
      "{0}",
      id.toString()
    );
    
    await RestoreStoreDistrict(id);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
