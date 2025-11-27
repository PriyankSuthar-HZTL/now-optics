import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { FormDataDoctorStorePayInfosDTO, LicenseFormResponseDTO } from "@/types/userSetup.types";
import { UserSetupUrlConstants } from "@/constants/userSetup.url.constants";

export const GetAllPayInformationWithGrid = (params: TableQueryParamsDTO, doctorId: number) => {
  return axios.get(SetupUrlConstants.GET_ALL_PAY_INFORMATION_WITH_GRID, {
    params: { ...params, doctorId: doctorId },
    ...HeaderConfig(),
  });
};

export const GetMasterLoopupByType = (lookupType: string) => {
  return axios.get(
    SetupUrlConstants.GET_MASTER_LOOPUP_BY_TYPE.replace("{0}", lookupType),
    HeaderConfig()
  );
};

export const GetStoreDropdown = (storeId: string) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_DROPDOWN.replace("{0}", storeId),
    HeaderConfig()
  );
};


export const AddPayInformationApi = (data: FormDataDoctorStorePayInfosDTO) => {
  const url = UserSetupUrlConstants.ADD_USER_SETUP_PAY_INFO;
  return axios.post<LicenseFormResponseDTO>(url, data, HeaderConfig());
};

export const GetPayInfoApi = (doctorPayId: string | number) => {
  return axios.get(UserSetupUrlConstants.GET_USER_SETUP_PAY_INFO_BY_ID.replace("{0}", doctorPayId.toString()), HeaderConfig());
};

export const DeletePayInfoApi = (id: number | string) => {
  return axios.delete(
    UserSetupUrlConstants.DELETE_USER_SETUP_PAY_INFO.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const PutPayInfoApi = (data: FormDataDoctorStorePayInfosDTO) => {
  const url = UserSetupUrlConstants.PUT_USER_SETUP_PAY_INFO;
  return axios.put<FormDataDoctorStorePayInfosDTO>(url, data, HeaderConfig());
};