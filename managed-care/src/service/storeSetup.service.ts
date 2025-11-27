import { HeaderConfig } from "../../../host/src/config/headerConfig";
import axios from "axios";
import { StoreSetupUrlConstants } from "../constants/managedCare.url.constants";

export const GetAllTaxEntity = () => {
  return axios.get(StoreSetupUrlConstants.GET_ALL_TAX_ENTITY, HeaderConfig());
};
