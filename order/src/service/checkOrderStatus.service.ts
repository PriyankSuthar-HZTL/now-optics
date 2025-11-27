import { checkOrderStatusUrlConstants } from "@/constants/checkOrderStatus.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { GetQueryParamsType } from "@root/host/src/types/customTablePagination.types";
import axios from "axios";

export const getLatesOrderStatus = async (
  phone: string,
  dob: string,
  params: GetQueryParamsType
) => {
  return axios.get(
    checkOrderStatusUrlConstants.GET_LATEST_ORDER_STATUS.replace(
      "{0}",
      phone
    ).replace("{1}", dob),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
};

export const getStoreDetails = async (storeId: string) => {
  return axios.get(
    checkOrderStatusUrlConstants.GET_STORE_DETAILS.replace("{0}", storeId),
    HeaderConfig()
  );
};
