import axios from "axios";
import { SetupUrlConstants } from "../constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { MarketingDmaData } from "@/types/marketingDma.types";

export const GetAllMarketingDmaWithGrid = async (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_MARKETING_DMA_WITH_GRID, {
    params: { showDeleted: viewDeactivatedRecords, filters, ...params },
    ...HeaderConfig()
  }
  );
}

export const DeleteMarketingDma = async (id: number) => {
  return axios.delete(SetupUrlConstants.REMOVE_MARKETING_DMA + id, HeaderConfig());
}

export const SaveMarketingDma = async (data: MarketingDmaData) => {
  return axios.post(SetupUrlConstants.ADD_NEW_MARKETING_DMA, data, HeaderConfig());
}

export const GetMarketingDmaById = async (
  id: number
) => {
  return axios.get(
    SetupUrlConstants.GET_MARKETING_DMA_BY_ID + id,
    HeaderConfig()
  );
}

export const UpdateMarketingDma = async (data: MarketingDmaData) => {
  return axios.put(SetupUrlConstants.UPDATE_MARKETING_DMA, data, HeaderConfig());
}

export const RestoreMarketingDma = async (id: number) => {
  return axios.put(SetupUrlConstants.REMOVE_MARKETING_DMA + id, {}, HeaderConfig());
}