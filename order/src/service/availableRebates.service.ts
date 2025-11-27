import { availableRebatesUrlConstants } from "@/constants/order.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const fetchAvailableRebates = () => {
  return axios.get(
    availableRebatesUrlConstants.GET_AVAILABLE_REBATES,
    HeaderConfig()
  );
};
