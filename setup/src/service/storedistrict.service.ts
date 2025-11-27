import axios from "axios";
import { SetupUrlConstants } from "../constants/setup.url.constants";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { StoreDistrictData } from "@/types/storeDistrict.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";

export const GetAllStoreDistrictWithGrid = async (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_STORE_DISTRICT_WITH_GRID, {
    params: { showDeleted: viewDeactivatedRecords, filters, ...params },
    ...HeaderConfig()
  }
  );
}

export const DeleteStoreDistrict = async (id: number) => {
  return axios.delete(SetupUrlConstants.REMOVE_STORE_DISTRICT + id, HeaderConfig());
}

export const RestoreStoreDistrict = async (id: number) => {
  return axios.put(SetupUrlConstants.RESTORE_STORE_DISTRICT + id, {}, HeaderConfig());
}

export const SaveStoreDistrict = async (data: StoreDistrictData) => {
  return axios.post(SetupUrlConstants.ADD_NEW_STORE_DISTRICT, data, HeaderConfig());
}

export const GetStoreDistrictById = async (
  id: number
) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_DISTRICT_BY_ID + id, HeaderConfig());
}

export const UpdateStoreDistrict = async (data: StoreDistrictData) => {
  return axios.put(SetupUrlConstants.UPDATE_STORE_DISTRICT, data, HeaderConfig());
}