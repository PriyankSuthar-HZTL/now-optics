import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { RuleTypePayload } from "../types/ruleType.types";

export const GetRuleTypesDataGrid = (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO
) => {
  return axios.get(ManagedCareUrlConstants.GET_RULE_TYPES_GRID_DATA, {
    params: { showDeleted: viewDeactivatedRecords, ...params },
    ...HeaderConfig(),
  });
};

export const GetRuleTypeById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_RULE_TYPE_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const GetRuleTypesDropdownData = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_RULE_TYPE_DROPDOWN_DATA,
    HeaderConfig()
  );
};

export const DeleteRuleType = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_RULE_TYPE.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const AddRuleType = (payload: RuleTypePayload) => {
  return axios.post(
    ManagedCareUrlConstants.ADD_RULE_TYPE,
    payload,
    HeaderConfig()
  );
};

export const UpdateRuleType = (payload: RuleTypePayload) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_RULE_TYPE,
    payload,
    HeaderConfig()
  );
};

export const ActivateRuleType = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_RULE_TYPE.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

