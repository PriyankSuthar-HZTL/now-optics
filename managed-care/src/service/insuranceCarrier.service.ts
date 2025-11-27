import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import { InsuranceCarrierData } from "../types/insuranceCarriers.types";

export const GetInsuranceCarriersGridData = (
  viewDeactivatedRecords: boolean,
  params: TableQueryParamsDTO
) => {
  return axios.get(ManagedCareUrlConstants.INSURENCE_CARRIERS_GRID_DATA, {
    params: { showDeleted: viewDeactivatedRecords, ...params },
    ...HeaderConfig(),
  });
};

export const GetInsuranceCarriersDropdownData = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_CARRIERS_DROPDOWN_DATA,
    HeaderConfig()
  );
};

export const GetInsuranceCarrierById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_INSURANCE_CARRIER_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const UpdateInsuranceCarrier = (data: InsuranceCarrierData) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_INSURANCE_CARRIER,
    data,
    HeaderConfig()
  );
};

export const SaveInsuranceCarrier = (data: InsuranceCarrierData) => {
  return axios.post(
    ManagedCareUrlConstants.SAVE_INSURANCE_CARRIER,
    data,
    HeaderConfig()
  );
};

export const DeleteInsuranceCarrier = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_INSURANCE_CARRIER.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const ActivateInsuranceCarrier = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_INSURANCE_CARRIER.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const getAddressByZipCode = (zipCode: string) => {
  return axios.get(
    `${ManagedCareUrlConstants.GET_ADDRESS_BY_ZIP}?postalCode=${zipCode}`,
    HeaderConfig()
  );
};
