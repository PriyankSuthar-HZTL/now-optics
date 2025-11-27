import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { UserTypeUrlConstants } from "@/constants/userType.url.constants";
import { UserTypeApiDTO } from "@/types/userType.types";

export const GetAllUserTypeDataWithGrid = async (
    viewDeactivatedUsers: boolean,
    params: TableQueryParamsDTO,
    filter: string,
) =>
    axios.get(
        UserTypeUrlConstants.GET_USER_TYPE_GRID, {
        params: { showDeleted: viewDeactivatedUsers, ...params, filters: filter },
        ...HeaderConfig()
    }
    );


export const DeleteUserType = async (
    id: number) =>
    axios.delete(UserTypeUrlConstants.GET_USER_TYPE_BY_ID.replace("{0}", id.toString()), HeaderConfig());


export const ActivateUserType = async (id: number) => axios.put(UserTypeUrlConstants.GET_USER_TYPE_BY_ID.replace("{0}", id.toString()), {}, HeaderConfig());

export const PutUserTypeApi = (data: UserTypeApiDTO) => {
    const url = UserTypeUrlConstants.USER_TYPE;
    return axios.put<UserTypeApiDTO>(url, data, HeaderConfig());
};

export const PostUserTypeApi = (data: UserTypeApiDTO) => {
    const url = UserTypeUrlConstants.USER_TYPE;
    return axios.post<UserTypeApiDTO>(url, data, HeaderConfig());
};

export const GetUserTypeByIDApi = (userId: string | number) => {
    return axios.get(UserTypeUrlConstants.GET_USER_TYPE_BY_ID.replace("{0}", userId.toString()), HeaderConfig());
};