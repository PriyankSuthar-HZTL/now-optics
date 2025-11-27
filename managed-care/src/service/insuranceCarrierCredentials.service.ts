import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { addNewInsurancePayload } from "@/types/insuranceCarrierCredentials.types";

export const GetInsuranceCarriersCredentialsGridData = (
  params: TableQueryParamsDTO,
  showDeleted: boolean
) => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_CARRIER_CREDENTIALS_GRID_DATA,
    {
      params: { ...params, showDeleted },
      ...HeaderConfig(),
    }
  );
};

export const GetInsuranceCarriersDropdown = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_CARRIERS_DROPDOWN_DATA,
    HeaderConfig()
  );
};

export const AddNewInsuranceCarrier = (data: addNewInsurancePayload) => {
  return axios.post(
    ManagedCareUrlConstants.ADD_NEW_INSURANCE_CARRIER,
    data,
    HeaderConfig()
  );
};

export const GetInsuranceCarrierDataById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_CARRIER_DATA_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const UpdateInsuranceCarrier = (data: addNewInsurancePayload) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_INSURANCE_CARRIER_CREDENTIALS,
    data,
    HeaderConfig()
  );
};

export const DeleteInsuranceCarrierCredentials = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_INSURANCE_CARRIER_CREDENTIALS.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const ActivateInsuranceCarrierCredentials = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_INSURANCE_CARRIER_CREDENTIALS.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const GetStoreDropdownByInsuranceCarrier = (
  insuranceCarrierId: number,
  storeId: string
) => {
  return axios.get(
    ManagedCareUrlConstants.GET_STORE_DROPDOWN_BY_INSURANCE_CARRIER.replace(
      "{0}",
      insuranceCarrierId.toString()
    ).replace("{1}", storeId),
    HeaderConfig()
  );
};
