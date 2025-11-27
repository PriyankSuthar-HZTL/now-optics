import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { UserSetupUrlConstants } from "@/constants/userSetup.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { FormDataDoctorLicensesDTO, FormDataUserSetupDTO, FormDataUserSetupUpdateAvailablityDTO, FormDataUserSetupUpdateDTO, LicenseFormResponseDTO, LinkPatientDTO } from "../types/userSetup.types";

export const GetDoctorLicenseApi = (
  params: TableQueryParamsDTO,
  doctorId: number | string
) => {
  // TODO: remove hard coded doctor id on Update functionality
  return axios.get(UserSetupUrlConstants.GET_DOCTOR_LICENSE, {
    params: { ...params, doctorId: doctorId },
    ...HeaderConfig(),
  });
};

export const DeleteDoctorLicenseApi = (id: number | string) => {
  return axios.delete(
    UserSetupUrlConstants.DELETE_DOCTOR_LICENSE.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const AddDoctorLicenseApi = (data: FormDataDoctorLicensesDTO) => {
  const url = UserSetupUrlConstants.ADD_DOCTOR_LICENSE;
  return axios.post<LicenseFormResponseDTO>(url, data, HeaderConfig());
};

export const GetUserTypesDropdownApi = () => {
  return axios.get(UserSetupUrlConstants.GET_USER_TYPE, HeaderConfig());
};

export const AddUserSetupApi = (data: FormDataUserSetupDTO) => {
  const url = UserSetupUrlConstants.ADD_USER_SETUP;
  return axios.post<FormDataUserSetupDTO>(url, data, HeaderConfig());
};

export const GetUserSetupDetailByIDApi = (userId: string | number) => {
  return axios.get(UserSetupUrlConstants.GET_USER_SETUP_DETAILS.replace("{0}", userId.toString()), HeaderConfig());
};

export const GetUserSetupDoctorLicenseInfoApi = (doctorLicenseId: string | number) => {
  return axios.get(UserSetupUrlConstants.GET_USER_SETUP_DOCTOR_LICENSE_INFO.replace("{0}", doctorLicenseId.toString()), HeaderConfig());
};

export const PutUserSetupDoctorLicenseApi = (data: FormDataDoctorLicensesDTO) => {
  const url = UserSetupUrlConstants.PUT_USER_SETUP_DOCTOR_LICENSE_INFO;
  return axios.put<FormDataDoctorLicensesDTO>(url, data, HeaderConfig());
};

export const PutUserSetupBasicInfoApi = (data: FormDataUserSetupUpdateDTO) => {
  const url = UserSetupUrlConstants.PUT_USER_SETUP_BASIC_INFO;
  return axios.put<FormDataUserSetupUpdateDTO>(url, data, HeaderConfig());
};

export const PutUserSetupAvailablityInfoApi = (data: FormDataUserSetupUpdateAvailablityDTO) => {
  const url = UserSetupUrlConstants.PUT_USER_SETUP_AVILAIBILITY_INFO;
  return axios.put<FormDataUserSetupUpdateAvailablityDTO>(url, data, HeaderConfig());
};

export const ActivateUT = async (ID: number) => axios.put(UserSetupUrlConstants.PUT_USER_TYPE.replace("{0}", `${ID}`), {}, HeaderConfig());

export const UnlinkPatinetSetupApi = (id: number | string) => {
  return axios.delete(
    UserSetupUrlConstants.UNLINK_PATIENT_SETUP.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const LinkPatientSetupApi = (data: LinkPatientDTO) => {
  const url = UserSetupUrlConstants.LINK_PATIENT_SETUP;
  return axios.post<LinkPatientDTO>(url, data, HeaderConfig());
};