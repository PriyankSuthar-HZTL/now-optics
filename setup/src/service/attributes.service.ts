import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { storeAttributesUrlConstants } from "@/constants/attributes.url.constants";

export const getAllDropdownOptionsByMasterLookUpCodes = (
  masterLookUpCodes: string
) =>
  axios.get(
    storeAttributesUrlConstants.GET_STORE_ATTRIBUTES_DROPDOWN_BY_ALL_MASTER_TYPE_CODE.replace(
      "{0}",
      masterLookUpCodes
    ),
    HeaderConfig()
  );

export const updateStoreAttributes = (data: any) =>
  axios.put(
    storeAttributesUrlConstants.UPDATE_STORE_ATTRIBUTES,
    data,
    HeaderConfig()
  );
