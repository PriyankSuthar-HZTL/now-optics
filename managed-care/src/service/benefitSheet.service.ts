import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { BenefitSheetPayload } from "@/types/benefitSheet.types";

export const GetBenefitSheetGridData = (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO
) => {
  return axios.get(ManagedCareUrlConstants.GET_BENEFIT_SHEET_GRID_DATA, {
    params: { showDeleted: viewDeactivatedRecords, ...params },
    ...HeaderConfig(),
  });
};

export const GetBenefitSheetById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_BENEFIT_SHEET_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const AddBenefitSheet = (data: BenefitSheetPayload) => {
  return axios.post(
    ManagedCareUrlConstants.ADD_BENEFIT_SHEET,
    data,
    HeaderConfig()
  );
};

export const UpdateBenefitSheet = (data: BenefitSheetPayload) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_BENEFIT_SHEET,
    data,
    HeaderConfig()
  );
};

export const DeleteBenefitSheet = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_BENEFIT_SHEET.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const ActivateBenefitSheet = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_BENEFIT_SHEET.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

