import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import {
  ManagedCareUrlConstants,
  OrderSetupUrlConstants,
} from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { InsurancePlanData } from "../types/insurancePlans.types";

export const GetInsurancePlansDataGrid = (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO,
  insuranceCarrierId: number | null
) => {
  return axios.get(ManagedCareUrlConstants.GET_INSURANCE_PLANS_GRID_DATA, {
    params: {
      showDeleted: viewDeactivatedRecords,
      insuranceCarrierId: insuranceCarrierId ? insuranceCarrierId : null,
      ...params,
    },
    ...HeaderConfig(),
  });
};

export const GetInsurancePlansDropdownData = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_PLANS_DROPDOWN_DATA,
    HeaderConfig()
  );
};

export const GetInsurancePlansByStoreIdAndByCarrierId = (
  storeId: number,
  insuranceCarrierId: number
) => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_PLANS_BY_STORE_ID_AND_BY_CARRIER_ID.replace(
      "{0}",
      storeId?.toString()
    ).replace("{1}", insuranceCarrierId?.toString()),
    HeaderConfig()
  );
};

export const GetInsurancePlanById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_PLAN_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const SaveInsurancePlan = (data: InsurancePlanData) => {
  return axios.post(
    ManagedCareUrlConstants.SAVE_INSURANCE_PLAN,
    data,
    HeaderConfig()
  );
};

export const UpdateInsurancePlan = (data: InsurancePlanData) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_INSURANCE_PLAN,
    data,
    HeaderConfig()
  );
};

export const DeleteInsurancePlan = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_INSURANCE_PLAN.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const ActivateInsurancePlan = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_INSURANCE_PLAN.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const GetProductTypeDropdown = () => {
  return axios.get(
    OrderSetupUrlConstants.GET_PRODUCT_TYPE_DROPDOWN,
    HeaderConfig()
  );
};

export const GetMasterProductDropdown = (
  productTypeId: number,
  text: string
) => {
  return axios.get(
    OrderSetupUrlConstants.GET_MASTER_PRODUCT_DROPDOWN.replace(
      "{1}",
      productTypeId.toString()
    ).replace("{0}", text),
    HeaderConfig()
  );
};
