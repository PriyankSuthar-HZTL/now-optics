import { TableQueryParamsDTO } from "@/types/patientCommunication.types";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import axios from "axios";
import { PatientCommunicationUrlConstants } from "@/constants/patientCommunicationUrl.constants";
import { EasyReorderPayload } from "@/types/easyReorder.types";

export const GetEasyReorder = (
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
    PatientCommunicationUrlConstants.GET_EASY_REORDER.replace(
      "{0}",
      flag.toString()
    ),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const AddEasyReorder = (data: EasyReorderPayload) => {
  return axios.post(
    PatientCommunicationUrlConstants.ADD_EASY_REORDER,
    data,
    HeaderConfig()
  );
};

export const UpdateEasyReorder = (data: EasyReorderPayload) => {
  return axios.put(
    PatientCommunicationUrlConstants.UPDATE_EASY_REORDER,
    data,
    HeaderConfig()
  );
};

export const GetEasyReorderDataForEdit = (Id: number) => {
  return axios.get(
    PatientCommunicationUrlConstants.GET_EASY_REORDER_DATA_FOR_EDIT.replace(
      "{0}",
      Id.toString()
    ),
    HeaderConfig()
  );
};
