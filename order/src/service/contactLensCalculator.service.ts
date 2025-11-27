import { contactLensRebatesUrls } from "@/constants/order.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const getProductDropdownForRebate = async (filterText: string) =>
  axios.get(
    contactLensRebatesUrls.GET_PRODUCT_LIST.replace("{filterText}", filterText),
    HeaderConfig()
  );

export const getCLRebateDetails = async (data: any) =>
  await axios.post(
    contactLensRebatesUrls.GET_REBATE_DETAILS,
    data,
    HeaderConfig()
  );
