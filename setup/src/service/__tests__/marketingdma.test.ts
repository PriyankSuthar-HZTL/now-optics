import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  GetAllMarketingDmaWithGrid,
  DeleteMarketingDma,
  SaveMarketingDma,
  GetMarketingDmaById,
  UpdateMarketingDma,
} from "../../service/marketingdma.service";

jest.mock("axios");
describe("Store Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a get request to the marketing dma grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 5;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = SetupUrlConstants.GET_ALL_MARKETING_DMA_WITH_GRID;
    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );
    await GetAllMarketingDmaWithGrid(expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { ...expectedParams },
      ...HeaderConfig(),
    });
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = SetupUrlConstants.REMOVE_MARKETING_DMA.replace(
      "{0}",
      id.toString()
    );

    await DeleteMarketingDma(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a post request to the marketing dma save", async () => {
    const data = {
      Description: "test desc",
      Code: "DMA"
    };

    const expectedUrl = SetupUrlConstants.ADD_NEW_MARKETING_DMA;

    await SaveMarketingDma(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a get request to the marketing dma by id endpoint", async () => {
    const id = 0;

    const expectedUrl =
      SetupUrlConstants.GET_MARKETING_DMA_BY_ID.replace(
        "{0}",
        id.toString()
      );

    await GetMarketingDmaById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a put request to the marketing dma update", async () => {
    const data = {
      Id: 0,
      Description: "Marketing Dma",
      Code: "QJUTTETw",
    };

    const expectedUrl = SetupUrlConstants.UPDATE_MARKETING_DMA;

    await UpdateMarketingDma(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });
});
