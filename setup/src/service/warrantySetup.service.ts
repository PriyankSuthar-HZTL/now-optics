import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { WarrantySetupPayload } from "@/types/warrantySetup.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const GetWarrantySetupGrid = (
  params: TableQueryParamsDTO,
  showDeleted: boolean
) => {
  return axios.get(SetupUrlConstants.GET_WARRANTY_SETUP_GRID, {
    params: { ...params, showDeleted },
    ...HeaderConfig(),
  });
};
export const GetWarrantyPlanDropdown = () => {
  return axios.get(SetupUrlConstants.GET_WARRANTY_PRODUCT_DROPDOWN, {
    ...HeaderConfig(),
  });
};

export const GetProductTypeDropdown = () => {
  return axios.get(SetupUrlConstants.GET_PRODUCT_TYPE_DROPDOWN, {
    ...HeaderConfig(),
  });
};

export const GetDiscountTypeDropdown = () =>
  axios.get(SetupUrlConstants.GET_DISCOUNT_DROPDOWN, HeaderConfig());

export const AddNewWarrantySetupDetails = (data: any) => {
  return axios.post(
    SetupUrlConstants.ADD_NEW_WARRANTY_SETUP,
    data,
    HeaderConfig()
  );
};

export const UpdateWarrantySetup = (data: WarrantySetupPayload) => {
  return axios.put(
    SetupUrlConstants.UPDATE_WARRANTY_SETUP,
    data,
    HeaderConfig()
  );
};
export const GetWarrantySetupById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_WARRANTY_SETUP_DETAILS.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const DeleteWarrantySetup = (id: number) => {
  return axios.delete(
    SetupUrlConstants.DELETE_WARRANTY_SETUP.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const ActivateWarrantySetup = (id: number) => {
  return axios.put(
    SetupUrlConstants.ACTIVATE_WARRANTY_SETUP.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );
};
