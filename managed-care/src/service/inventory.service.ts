import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";

export const GetProductTypeSelectOptions = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_PRODUCT_TYPE_SELECT_OPTIONS,
    HeaderConfig()
  );
};
