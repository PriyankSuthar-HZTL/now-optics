import { HeaderConfig } from "../../../host/src/config/headerConfig";
import axios from "axios";
import { PatientCommunicationUrlConstants } from "@/constants/patientCommunicationUrl.constants";
import {
  MyAccountPayload,
  OrderPayload,
  OrderPayloadForEdit,
  RxRenewalPayload,
  SchedulingPayload,
  StantonAccessPayload,
  TableQueryParamsDTO,
} from "@/types/patientCommunication.types";
import {
  AddNoteRequest,
  AddNoteResponse,
  GetCCPADataResponse,
  GetCCPAStatusGridResponse,
  GetCCPAStatusResponse,
  UpdateCCPAStatusRequest,
  UpdateCCPAStatusResponse,
} from "@/types/ccpaRequests.types";

export const GetDemographicData = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }

  return axios.get(
    PatientCommunicationUrlConstants.GET_DEMOGRAPHICS_TABLE.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const GetMyAccountData = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }
  return axios.get(
    PatientCommunicationUrlConstants.GET_MYACCOUNT_TABLE.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const GetSchedulerData = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }
  return axios.get(
    PatientCommunicationUrlConstants.GET_SCHEDULING_TABLE.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const GetOrderData = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }
  return axios.get(
    PatientCommunicationUrlConstants.GET_ORDER_TABLE.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const AddMyAccount = (data: MyAccountPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_MYACCOUNT,
    data,
    HeaderConfig()
  );
};

export const AddDemographic = (data: MyAccountPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_DEMOGRAPHICS,
    data,
    HeaderConfig()
  );
};

export const AddOrderService = (data: OrderPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_ORDER,
    data,
    HeaderConfig()
  );
};

export const UpdateDemographics = (data: MyAccountPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_DEMOGRAPHICS,
    data,
    HeaderConfig()
  );
};

export const AddSchedulerService = (data: SchedulingPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_SCHEDULING,
    data,
    HeaderConfig()
  );
};

export const GetDemographicDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_DEMOGRAPHICS_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const GetAppointmentType = () => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_ALL_APPOINTMENT_TYPE,
    HeaderConfig()
  );
};

export const DeletePatientCommunicationRecord = (Id: number) => {
  return axios.delete(
    PatientCommunicationUrlConstants.DELETE_RECORD.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const GetAppointmentStatus = () => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_ALL_APPOINTMENT_STATUS,
    HeaderConfig()
  );
};

export const GetSchedulerDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_SCHEDULING_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const GetMyAccountDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_MYACCOUNT_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const UpdateSchedulerService = (data: SchedulingPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.SCHEDULING_UPDATE,
    data,
    HeaderConfig()
  );
};

export const UpdateMyAccount = (data: MyAccountPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_MYACCOUNT,
    data,
    HeaderConfig()
  );
};

export const GetOrderDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_ORDER_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const UpdateOrderData = (payload: OrderPayloadForEdit) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_ORDER,
    payload,
    HeaderConfig()
  );
};

export const ReactivePatientCommunicationRecord = (Id: number) => {
  return axios.put(
    PatientCommunicationUrlConstants.REACTIVE_PATIENT_COMMUNICATION.replace(
      "{0}",
      Id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const AddRxRenewal = (data: RxRenewalPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_RX_RENEWAL,
    data,
    HeaderConfig()
  );
};

export const AddStantonAccess = (data: StantonAccessPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_STANTON_ACCESS,
    data,
    HeaderConfig()
  );
};

export const updateRxRenewal = (data: RxRenewalPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_RX_RENEWAL,
    data,
    HeaderConfig()
  );
};

export const updateStantonAccess = (data: StantonAccessPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_STANTON_ACCESS,
    data,
    HeaderConfig()
  );
}

export const GetCCPAData = (queryString: string) => {
  return axios.get<GetCCPADataResponse>(
    PatientCommunicationUrlConstants.CCPA_GRID + queryString,
    HeaderConfig()
  );
};

export const GetRxRenewal = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }
  return axios.get(
    PatientCommunicationUrlConstants.GET_RX_RENEWAL.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};
export const GetStantonAccess = (
  flag: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters.length > 0) {
    updatedParamsForSorting.filters = filters;
  }
  if (!params.sortField) {
    updatedParamsForSorting.sortField = "Id";
    updatedParamsForSorting.sortDescending = true;
  }
  return axios.get(
    PatientCommunicationUrlConstants.GET_STANTON_ACCESS.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const GetCCPAStatusDropdown = () => {
  return axios.get<GetCCPAStatusResponse>(
    PatientCommunicationUrlConstants.CCPA_GRID_STATUS,
    HeaderConfig()
  );
};

export const UpdateCCPAStatus = (payload: UpdateCCPAStatusRequest) => {
  return axios.put<UpdateCCPAStatusResponse>(
    PatientCommunicationUrlConstants.UPDATE_CCPA_STATUS,
    payload,
    HeaderConfig()
  );
};

export const GetCCPAStatusGrid = (id: number, queryString: string) => {
  return axios.get<GetCCPAStatusGridResponse>(
    PatientCommunicationUrlConstants.CCPA_STATUS_GRID.replace(
      "{0}",
      id.toString()
    ) + queryString,
    HeaderConfig()
  );
};

export const AddNote = (payload: AddNoteRequest) => {
  return axios.post<AddNoteResponse>(
    PatientCommunicationUrlConstants.ADD_NOTE,
    payload,
    HeaderConfig()
  );
};

export const GetRxRenewalDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_RX_RENEWAL_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};

export const GetStantonAccessDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_STANTON_ACCESS_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
}
