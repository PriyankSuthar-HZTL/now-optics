import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { MasterSetupUrlConstants } from "../constants/managedCare.url.constants";

export const GetAllMasterLookUpByLookupType = (LookupType: string) => {
  return axios.get(
    MasterSetupUrlConstants.GET_ALL_MASTER_LOOKUP_BY_LOOKUP_TYPE.replace(
      "{0}",
      LookupType
    ),
    HeaderConfig()
  );
};

export const GetAllCountryCode = () => {
  return axios.get(
    MasterSetupUrlConstants.GET_ALL_COUNTRY_CODE,
    HeaderConfig()
  );
};
