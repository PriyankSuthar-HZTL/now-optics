import axios from "axios";
import { JobTrackingUrlConstants } from "@/constants/jobTracking.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import {
  getAllJobSheetDTO,
  PostVerifyOrderTrayNumberDTO,
} from "@/types/jobTracking.types";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const GetOrderStatusApi = () => {
  return axios.get(JobTrackingUrlConstants.GET_ORDER_STATUS, HeaderConfig());
};

export const PostVerifyOrderTrayNumberApi = (
  payload: PostVerifyOrderTrayNumberDTO,
  gReCaptchaToken?: string | null
) => {
  return axios.post(
    JobTrackingUrlConstants.POST_VERIFY_ORDER_TRAY_NUMBER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const PostUpdateStatusApi = (
  payload: PostVerifyOrderTrayNumberDTO,
  gReCaptchaToken?: string | null
) => {
  return axios.post(JobTrackingUrlConstants.POST_UPDATE_STATUS, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};

export const GetUpdateStatusGridApi = async (
  BatchId: string,
  params: TableQueryParamsDTO,
  filter: string
) =>
  axios.get(
    JobTrackingUrlConstants.GET_UPDATE_STATUS_GRID.replace(
      "{0}",
      BatchId?.toString()
    ),
    {
      params: { ...params, filters: filter },
      ...HeaderConfig(),
    }
  );

export const GetdistributionCenterApi = () => {
  return axios.get(
    JobTrackingUrlConstants.GET_DISTRIBUTION_CENTER,
    HeaderConfig()
  );
};

export const GetOrderStatusTableApi = (
  OrderId: string,
  params: TableQueryParamsDTO,
  filter: string
) => {
  return axios.get(
    JobTrackingUrlConstants.GET_ORDER_STATUS_TABLE.replace(
      "{0}",
      OrderId?.toString()
    ),
    {
      params: { ...params, filters: filter },
      ...HeaderConfig(),
    }
  );
};
export const GetJobTrackingParentTableApi = (
  searchValue: any,
  params: TableQueryParamsDTO,
  filter: string
) => {
  return axios.get(JobTrackingUrlConstants.GET_JOB_TRACKING_PARENT_TABLE, {
    params: { ...searchValue, ...params, filters: filter },
    ...HeaderConfig(),
  });
};

export const getProductOrderSheetApi = (id: string) => {
  return axios.get(
    JobTrackingUrlConstants.GET_JOBSHEET_PRODUCT_ORDER.replace("{0}", id),
    {
      ...HeaderConfig(),
    }
  );
};

export const GetJobTransferListApi = (
  searchValue: any,
  params: TableQueryParamsDTO,
  filter: string
) => {
  return axios.get(JobTrackingUrlConstants.GET_JOB_TRANSFER_LIST, {
    params: { ...searchValue, ...params, filters: filter },
    ...HeaderConfig(),
  });
};

export const PostJobTransferApi = (
  payload: any,
  gReCaptchaToken?: string | null
) => {
  return axios.post(JobTrackingUrlConstants.POST_JOB_TRANSFER, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};

export const GetJobHistoryApi = (
  params: TableQueryParamsDTO,
  filter: string
) => {
  return axios.get(JobTrackingUrlConstants.GET_JOB_HISTORY, {
    params: { ...params, filters: filter },
    ...HeaderConfig(),
  });
};

export const GetDCListApi = () => {
  return axios.get(JobTrackingUrlConstants.GET_DC_LIST, HeaderConfig());
};

export const getAllJobSheets = (payload: getAllJobSheetDTO) => {
  return axios.post(JobTrackingUrlConstants.PATIENT_GET_ALL_JOBSHEETS, payload, {
    ...HeaderConfig(),
  });
};
