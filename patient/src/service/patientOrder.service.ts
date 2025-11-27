import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";
import {
  GetRefundHistoryResponse,
  ProcessPaymentResponse,
  getAllJobSheetDTO,
} from "@/types/orderTab.types";
import {
  CollectBalanceRequest,
  CollectBalanceResponse,
  GetPaymentByOrderGroupResponse,
  GetPaymentDetailsResponse,
  GetPaymentTypeResponse,
  GetRefundTypeWithAmountResponse,
  OverrideTerminalRequest,
  OverrideTerminalResponse,
  ProcessRefundRequest,
  ProcessRefundResponse,
  ProcessWriteOffRequest,
  ProcessWriteOffResponse,
  RefundDetailsResponse,
  RefundReasonResponse,
  UpdatePaymentTypeResponse,
} from "@/types/orderTab.types";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const getOrderGroup = (
  patientId: string,
  params: GetQueryParamsType,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters !== "") {
    updatedParamsForSorting.filters = filters;
  }
  return axios.get(
    PatientUrlConstants.GET_ORDER_GROUP.replace("{0}", patientId),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const getProductOrder = (
  patientId: string,
  params: GetQueryParamsType,
  filters: string
) => {
  const updatedParamsForSorting = {
    ...params,
  };
  if (filters !== "") {
    updatedParamsForSorting.filters = filters;
  }
  return axios.get(
    PatientUrlConstants.GET_PRODUCT_ORDER.replace("{0}", patientId),
    {
      params: updatedParamsForSorting,
      ...HeaderConfig(),
    }
  );
};

export const getOrderGroupReceipt = (id: string) => {
  return axios.get(
    PatientUrlConstants.GET_ORDER_GROUP_RECEIPT.replace("{0}", id),
    {
      ...HeaderConfig(),
    }
  );
};

export const getProductOrderSheet = (id: string) => {
  return axios.get(
    PatientUrlConstants.GET_JOBSHEET_PRODUCT_ORDER.replace("{0}", id),
    {
      ...HeaderConfig(),
    }
  );
};

export const getAllJobSheets = (payload: getAllJobSheetDTO) => {
  return axios.post(PatientUrlConstants.GET_ALL_JOBSHEETS, payload, {
    ...HeaderConfig(),
  });
};
export const getRefundTypeWithAmount = (orderGroupId: number) => {
  return axios.get<GetRefundTypeWithAmountResponse>(
    PatientUrlConstants.GET_REFUND_TYPE_WITH_AMOUNT + orderGroupId,
    {
      ...HeaderConfig(),
    }
  );
};

export const processWriteOff = ({
  OrderGroupId,
  ...payload
}: ProcessWriteOffRequest) => {
  return axios.post<ProcessWriteOffResponse>(
    PatientUrlConstants.PROCESS_WRITEOFF + OrderGroupId,
    payload,
    {
      ...HeaderConfig(),
    }
  );
};

export const overrideTerminal = (payload: OverrideTerminalRequest) => {
  return axios.post<OverrideTerminalResponse>(
    PatientUrlConstants.OVERRIDE_TERMINAL,
    payload,
    {
      ...HeaderConfig(),
    }
  );
};

export const getPaymentByOrderGroup = (
  orderGroupId: number,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get<GetPaymentByOrderGroupResponse>(
    PatientUrlConstants.GET_PAYMENT_BY_ORDER_GROUP + orderGroupId + "/grid",
    {
      ...HeaderConfig(),
      params: { ...params, filters },
    }
  );
};

export const getPaymentDetails = (orderGroupId: number) => {
  return axios.get<GetPaymentDetailsResponse>(
    PatientUrlConstants.GET_PAYMENT_DETAILS.replace(
      "{0}",
      orderGroupId.toString()
    ),
    {
      ...HeaderConfig(),
    }
  );
};

export const updatePaymentType = (
  orderGroupPaymentId: number,
  paymentTypeId: number,
  amount?: string | null
) => {
  let url = PatientUrlConstants.UPDATE_PAYMENT_TYPE.replace(
    "{0}",
    orderGroupPaymentId.toString()
  ).replace("{1}", paymentTypeId.toString());
  if (amount) {
    url = url + "?amount=" + amount;
  }
  return axios.put<UpdatePaymentTypeResponse>(url, undefined, {
    ...HeaderConfig(),
  });
};

export const getPaymentType = (storeNumber: number) => {
  return axios.get<GetPaymentTypeResponse>(
    PatientUrlConstants.GET_PAYMENT_TYPE.replace("{0}", storeNumber.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const collectBalance = (payload: CollectBalanceRequest) => {
  return axios.post<CollectBalanceResponse>(
    PatientUrlConstants.COLLECT_BALANCE,
    payload,
    { ...HeaderConfig() }
  );
};

export const getRefundByOrderGroup = (orderGroupId: number) => {
  return axios.get(
    PatientUrlConstants.GET_REFUND_BY_ORDER_GROUP + orderGroupId,
    {
      ...HeaderConfig(),
    }
  );
};

export const processRefund = (
  payload: ProcessRefundRequest,
  OrderGroupId: number
) => {
  const { IsOverrideTerminal } = payload;

  if (IsOverrideTerminal) {
    return axios.post<ProcessRefundResponse>(
      PatientUrlConstants.OVERRIDE_TERMINAL_REFUND,
      payload,
      {
        ...HeaderConfig(),
      }
    );
  }
  return axios.post<ProcessRefundResponse>(
    PatientUrlConstants.PROCESS_REFUND,
    payload,
    {
      ...HeaderConfig(),
    }
  );
};

export const getRefundReasons = () => {
  return axios.get<RefundReasonResponse>(PatientUrlConstants.REFUND_REASON, {
    ...HeaderConfig(),
  });
};

export const getRefundDetails = (orderGroupId: number) => {
  return axios.get<RefundDetailsResponse>(
    PatientUrlConstants.REFUND_DETAILS + orderGroupId,
    {
      ...HeaderConfig(),
    }
  );
};

export const getRefundHistory = (
  orderGroupId: number,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get<GetRefundHistoryResponse>(
    PatientUrlConstants.REFUND_HISTORY + orderGroupId,
    {
      ...HeaderConfig(),
      params: { ...params, filters },
    }
  );
};

export const processPayment = (orderGroupId: number) => {
  return axios.put<ProcessPaymentResponse>(
    PatientUrlConstants.PROCESS_PAYMENT + orderGroupId,
    undefined,
    {
      ...HeaderConfig(),
    }
  );
};

export const getPaymentRefundStatus = (
  orderGroupId: number,
  isPaymentRequest: boolean
) => {
  return axios.get(
    PatientUrlConstants.GET_PAYMENT_REFUND_STATUS.replace(
      "{0}",
      orderGroupId.toString()
    ).replace("{1}", isPaymentRequest.toString()),
    {
      ...HeaderConfig(),
    }
  );
};
