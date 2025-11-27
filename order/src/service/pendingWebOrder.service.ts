import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PENDING_WEB_URL_CONSTANTS } from "@/constants/pendingWebOrder.url.constants";
import { PendingWebOrderParamDTO } from "@/types/PendingWebOrder.types";

export const getPendingWebOrders = (params: PendingWebOrderParamDTO) =>
  axios.get(PENDING_WEB_URL_CONSTANTS.GET_PENDING_WEB_ORDERS, {
    headers: HeaderConfig().headers,
    params,
  });

export const saveApproveOrRejectRx = (payload: {
  PrescriptionId: number;
  OnlineRxStatusCode: string;
  OnlineRxRejectionTypeId?: number;
  OnlineRxRemark?: string;
}) =>
  axios.post(PENDING_WEB_URL_CONSTANTS.SAVE_APPROVE_OR_REJECT_RX, payload, {
    headers: HeaderConfig().headers,
  });
