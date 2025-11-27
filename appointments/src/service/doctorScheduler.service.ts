import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { AppintmentsUrlConstants } from "../constants/appointments.url.constants";
import {
  AddDoctorScheduleBodyDTO,
  CancelSchedulePayloadDTO,
  CancelScheduleResponseDTO,
  ClinicalSchReportDataDTO,
  ClinicalScheduleRecurringTypeResponseDTO,
  DoctorSchedulesResponseDTO,
  DoctorsListResponseDTO,
  EditDoctorScheduleBodyDTO,
  GetCSReportResponseDTO,
  GetConfigByCodeResponseDTO,
  GetDistrictsForDoctorsVoResDTO,
  GetDoctorSechedulesBodyDTO,
  GetStoresForDoctorsVoResDTO,
  ReportEmployeeListResposneDTO,
  SaveScheduleResponseDTO,
} from "../types/doctorSchedulerSevice.types";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

const getDoctorsSchedules = (
  data: GetDoctorSechedulesBodyDTO,
  storeId: number
) => {
  const url = AppintmentsUrlConstants.GET_CLINICAL_SCHEDULE_URL.replace(
    "{0}",
    `${storeId}`
  );
  return axios.post<DoctorSchedulesResponseDTO>(url, data, HeaderConfig());
};

const addDoctorSchedule = (data: AddDoctorScheduleBodyDTO) => {
  const url = AppintmentsUrlConstants.ADD_CLINICAL_SCHEDULE_URL;
  return axios.post<SaveScheduleResponseDTO>(url, data, HeaderConfig());
};

const editDoctorSchedule = (data: EditDoctorScheduleBodyDTO) => {
  const url = AppintmentsUrlConstants.EDIT_CLINICAL_SCHEDULE_URL;
  return axios.put<SaveScheduleResponseDTO>(url, data, HeaderConfig());
};

const cancelDoctorSchedule = (data: CancelSchedulePayloadDTO) => {
  const url = AppintmentsUrlConstants.CANCEL_CLINICAL_SCHEDULE_URL;
  return axios.post<CancelScheduleResponseDTO>(url, data, HeaderConfig());
};

const getAllVirtualOpticiansByStoreId = (storeId: number) => {
  const url =
    AppintmentsUrlConstants.GET_ALL_VIRTUAL_OPTICIONS_BY_STORE_ID.replace(
      "{0}",
      `${storeId}`
    );
  return axios.get<DoctorsListResponseDTO>(url, HeaderConfig());
};

const getAllDoctorsByStoreId = (storeId: number) => {
  const url = AppintmentsUrlConstants.GET_ALL_DOCTORS_BY_STORE_ID.replace(
    "{0}",
    `${storeId}`
  );
  return axios.get<DoctorsListResponseDTO>(url, HeaderConfig());
};

const getAllMasterLookupByType = (lookupType: string) => {
  const url = AppintmentsUrlConstants.GET_ALL_MASTER_LOOKUP_BY_TYPE.replace(
    "{0}",
    lookupType
  );
  return axios.get<ClinicalScheduleRecurringTypeResponseDTO>(
    url,
    HeaderConfig()
  );
};

const getConfigurationByCode = (code: string) => {
  const url =
    AppintmentsUrlConstants.GET_MASTER_SETUP_CONFIG_BY_CONFIG_CODE.replace(
      "{0}",
      code
    );
  return axios.get<GetConfigByCodeResponseDTO>(url, HeaderConfig());
};

// get stores by doctors or vo userId (list of stores on which they have accessed);
const getStoresForDoctorsVo = (userId: number) => {
  const url = AppintmentsUrlConstants.GET_STORES_FOR_DOCTORS_VO.replace(
    "{0}",
    `${userId}`
  );
  return axios.get<GetStoresForDoctorsVoResDTO>(url, HeaderConfig());
};

const getDistrictsForDoctorsVo = (userId: number) => {
  const url = AppintmentsUrlConstants.GET_DISTRICTS_FOR_DOCTORS_VO.replace(
    "{0}",
    `${userId}`
  );
  return axios.get<GetDistrictsForDoctorsVoResDTO>(url, HeaderConfig());
};

const GetStoreList = async (storeName: string) =>
  axios.get(AppintmentsUrlConstants.GET_STORE + storeName, HeaderConfig());

const getClinicalSchedulerReport = async (
  data: ClinicalSchReportDataDTO,
  params: TableQueryParamsDTO
) => {
  return axios.post<GetCSReportResponseDTO>(
    AppintmentsUrlConstants.GET_CLINICAL_SCHEDULER_REPORT,
    data,
    {
      params,
      ...HeaderConfig(),
    }
  );
};

const getEployeeListForReport = async (data: number[] | null) => {
  return axios.post<ReportEmployeeListResposneDTO>(
    AppintmentsUrlConstants.GET_EMPLOYEES_FOR_CLINICAL_SCHEDULER_REPORT,
    data,
    HeaderConfig()
  );
};

export {
  getDoctorsSchedules,
  addDoctorSchedule,
  cancelDoctorSchedule,
  editDoctorSchedule,
  getAllVirtualOpticiansByStoreId,
  getAllDoctorsByStoreId,
  getAllMasterLookupByType,
  getConfigurationByCode,
  getStoresForDoctorsVo,
  getDistrictsForDoctorsVo,
  GetStoreList,
  getClinicalSchedulerReport,
  getEployeeListForReport,
};
