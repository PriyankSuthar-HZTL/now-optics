import { CLOSING } from "@/constants/Closing.url.constants";
import { ClosingDataDTO } from "@/types/closing.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
export const getClosingTableData = async (storeId: string) =>
  await axios.get(
    CLOSING.GET_CLOSING_TABLE_DATA.replace("{0}", storeId),
    HeaderConfig()
  );

export const saveClosingTableData = async (data: ClosingDataDTO) =>
  await axios.post(CLOSING.SAVE_CLOSING_TABLE_DATA, data, HeaderConfig());

export const getClosingMrsCartCountWithoutPayment = async (storeId: string) =>
  await axios.get(
    CLOSING.GET_CLOSING_MRS_CART_COUNT_WITHOUT_PAYMENT.replace("{0}", storeId),
    HeaderConfig()
  );

export const getPaymentsTableData = async (
  storeId: string,
  isPaymentDetailsRequired: boolean,
  tenderType: string,
  params: any
) =>
  await axios.get(
    CLOSING.GET_PAYMENTS_TABLE_DATA.replace("{0}", storeId)
      .replace("{1}", tenderType)
      .replace("{2}", isPaymentDetailsRequired.toString()),
    { params: { ...params }, ...HeaderConfig() }
  );
