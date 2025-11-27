import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const GetAllUserSetupDataWithGrid = async (
  viewDeactivatedUsers: boolean,
  params: TableQueryParamsDTO,
  filter: string,
  roles?: string
) => {
  const qParams: any = {
    showDeleted: viewDeactivatedUsers,
    ...params,
    filters: filter,
  };
  if (roles) {
    qParams["role"] = roles;
  }
  return axios.get(SetupUrlConstants.GET_ALL_USER_SETUP_USER_TABLE_WITH_GRID, {
    params: qParams,
    ...HeaderConfig(),
  });
};
  

export const DeleteUser = async (
  id: number) =>
  axios.delete(SetupUrlConstants.USER_SETUP_REMOVE_USER.replace("{id}", id.toString()), HeaderConfig());
