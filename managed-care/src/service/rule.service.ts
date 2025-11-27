import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { RulePayload } from "../types/rule.types";

export const GetRulesDataGrid = (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO
) => {
  return axios.get(ManagedCareUrlConstants.GET_RULES_GRID_DATA, {
    params: { showDeleted: viewDeactivatedRecords, ...params },
    ...HeaderConfig(),
  });
};

export const GetRuleById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_RULE_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const UpdateRule = (data: RulePayload) => {
  return axios.put(ManagedCareUrlConstants.UPDATE_RULE, data, HeaderConfig());
};

export const AddRule = (data: RulePayload) => {
  return axios.post(ManagedCareUrlConstants.ADD_RULE, data, HeaderConfig());
};

export const DeleteRule = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_RULE.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const ActivateRule = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_RULE.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

