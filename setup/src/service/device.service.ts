import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { AddDeviceData, UpdateData } from "@/types/Store.types";

export const GetAllStoreDeviceWithGrid = async (params: TableQueryParamsDTO, filters: string) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_STORE_DEVICE_WITH_GRID, {
      params: { filters, ...params},
      ...HeaderConfig()
    }
  );
}

export const GetStoreDeviceById = async (
  id: number
) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_DEVICE_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
}

export const UpdateStoreDevice = async (data: UpdateData) => {
  return axios.put(SetupUrlConstants.UPDATE_STORE_DEVICE, data, HeaderConfig());
}

export const AddNewStoreDevice = async (data: AddDeviceData) => {
  return axios.post(SetupUrlConstants.ADD_NEW_STORE_DEVICE, data, HeaderConfig());
}

export const RemoveAllDefaultStoreDevice = async (id: number) => {
  return axios.put(SetupUrlConstants.REMOVE_ALL_DEFAULT_STORE_DEVICE.replace("{id}", id.toString()), {}, HeaderConfig());
}

export const UpdateRefundStoreDevice = async (id: number) => {
  return axios.put(SetupUrlConstants.UPDATE_REFUND_STORE_DEVICE.replace("{id}", id.toString()), {}, HeaderConfig());
}

export const UpdateDefaultSerialNumber = async (id: number) => {
  return axios.put(SetupUrlConstants.UPDATE_DEFAULT_SERIAL_NUMBER.replace("{id}", id.toString()), {} ,HeaderConfig());
}
