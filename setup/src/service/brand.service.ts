import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { BrandPayload } from "@/types/common.types";

export const GetAllBrandsInGrid = (
  viewDeactivatedRecords: boolean,
  filters: string,
  params: TableQueryParamsDTO
) => {
  return axios.get(SetupUrlConstants.GET_ALL_BRAND_WITH_GRID, {
    params: { showDeleted: viewDeactivatedRecords, filters, ...params },
    ...HeaderConfig(),
  });
};

export const AddBrand = (data: BrandPayload) => {
  return axios.post(SetupUrlConstants.ADD_BRAND, data, HeaderConfig());
};

export const GetBrandById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_BRAND_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const UpdateBrand = (data: BrandPayload, Id: number) => {
  return axios.put(
    SetupUrlConstants.UPDATE_BRAND,
    { ...data, Id },
    HeaderConfig()
  );
};

export const DeleteBrand = (id: number) => {
  return axios.delete(
    SetupUrlConstants.REMOVE_BRAND.replace("{0}", id.toString()),
    HeaderConfig()
  );
}

export const RestoreBrand = (id: number) => {
  return axios.put(
    SetupUrlConstants.REMOVE_BRAND.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );
}
