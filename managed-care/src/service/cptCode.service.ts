import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { CPTCodeData } from "../types/cptCodeAndProductType.types";

export const GetCptCodeGridData = (params: TableQueryParamsDTO) => {
  return axios.get(ManagedCareUrlConstants.CPT_CODE_GRID_DATA, {
    params,
    ...HeaderConfig(),
  });
};

export const GetCptCodeById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.CPT_CODE_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const GetCptCodeSelectOptions = () => {
  return axios.get(
    ManagedCareUrlConstants.CPT_CODE_DROPDOWN_DATA,
    HeaderConfig()
  );
};

export const UpdateCPTCode = (data: CPTCodeData) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_CPT_CODE,
    data,
    HeaderConfig()
  );
};

export const SaveCPTCode = (data: CPTCodeData) => {
  return axios.post(
    ManagedCareUrlConstants.SAVE_CPT_CODE,
    data,
    HeaderConfig()
  );
};

export const DeleteCptCode = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_CPT_CODE.replace("{0}", id.toString()),
    HeaderConfig()
  );
};
