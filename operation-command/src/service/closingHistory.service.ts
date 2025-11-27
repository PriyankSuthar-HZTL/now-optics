import { CLOSING_HISTORY } from "@/constants/ClosingHistory.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
import dayjs from "dayjs";

export const getClosingHistoryData = async (
  storeId: string,
  date: string,
  params: any,
  filters: string
) =>
  {
    return await axios.get(
    CLOSING_HISTORY.GET_CLOSING_HISTORY_TABLE_DATA.replace(
      "{0}",
      storeId
    ).replace("{1}", dayjs(date).format("YYYY-MM-DDT00:00:00")),
    { ...HeaderConfig(), params: { ...params, filters } }
  )};

export const getStoreList = async (store: string) =>
  await axios.get(
    CLOSING_HISTORY.GET_STORE_LIST.replace("{0}", store),
    HeaderConfig()
  );

export const getClosingDetails = async (closingId: string) => {
  return axios.get(
    CLOSING_HISTORY.GET_CLOSING_DETAILS.replace("{0}", closingId),
    HeaderConfig()
  );
};
