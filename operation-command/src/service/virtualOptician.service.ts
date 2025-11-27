import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
import { VirtualOpticianUrls } from "@/constants/virtualOptician.url.constants";
import {
  DispensedVoOrdersResponseDTO,
  GetVoOrderDetailsResponseDTO,
  MeasurementVerficationTableDataDTO,
  RxInfoResponseDTO,
  UpdateMeasurementBodyDTO,
  UpdateMeasurementsResponseDTO,
  UpdateVtoFlagResponseDTO,
  VOCompletedOrderResponseDTO,
} from "@/types/virtualOptician.types";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const getMeasurementVerTableData = async (
  userId: number,
  params: TableQueryParamsDTO
) => {
  let url =
    VirtualOpticianUrls.GET_VO_MESUREMENT_VERIFICAITON_ORDERS_TABLE_DATA.replace(
      "{0}",
      `${userId}`
    );
  return axios.get<MeasurementVerficationTableDataDTO>(url, {
    params,
    ...HeaderConfig(),
  });
};
export const getPendingDispenseVerTableData = async (
  userId: number,
  params: TableQueryParamsDTO
) => {
  let url = VirtualOpticianUrls.GET_VO_DISPENSED_ORDERS_TABLE_DATA.replace(
    "{0}",
    `${userId}`
  );
  return axios.get<DispensedVoOrdersResponseDTO>(url, {
    params: params,
    ...HeaderConfig(),
  });
};
export const getCompletedOrdersTableData = async (
  userId: number,
  params: TableQueryParamsDTO
) => {
  let url = VirtualOpticianUrls.GET_VO_COMPLETED_ORDERS_TABLE_DATA.replace(
    "{0}",
    `${userId}`
  );
  return axios.get<VOCompletedOrderResponseDTO>(url, {
    params: params,
    ...HeaderConfig(),
  });
};

export const getVoOrderDetails = async (queueId: number, userId: number) => {
  let url = VirtualOpticianUrls.GET_VO_ORDERS_DETAILS_DATA.replace(
    "{0}",
    `${queueId}`
  ).replace("{1}", `${userId}`);
  return axios.get<GetVoOrderDetailsResponseDTO>(url, HeaderConfig());
};

export const getOrderRxInfoDetails = async (orderNumber: number) => {
  let url = VirtualOpticianUrls.GET_ORDER_RXINFO_DETAILS.replace(
    "{0}",
    `${orderNumber}`
  );
  return axios.get<RxInfoResponseDTO>(url, HeaderConfig());
};

export const updateMeasurements = async (data: UpdateMeasurementBodyDTO) => {
  let url = VirtualOpticianUrls.UPDATE_VO_ORDER_MEASUREMENTS;

  return axios.post<UpdateMeasurementsResponseDTO>(url, data, HeaderConfig());
};

export const confirmVtoOrder = async (queueId: number) => {
  let url = VirtualOpticianUrls.CONFIRM_VO_ORDER.replace("{0}", `${queueId}`);
  return axios.put(url, {}, HeaderConfig());
};

export const updateVtoFlag = async (queueId: number) => {
  let url = VirtualOpticianUrls.UPDATE_VTO_FLAG.replace("{0}", `${queueId}`);
  return axios.put<UpdateVtoFlagResponseDTO>(url, {}, HeaderConfig());
};

export const AddPaperCapture = (
  patientId: number,
  data: any,
  captchaToken?: string | null
) => {
  return axios.post(
    VirtualOpticianUrls.ADD_PAPER_CAPTURE.replace("{0}", `${patientId}`),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        "Content-Type": "multipart/form-data",
        recaptchaToken: captchaToken,
      },
    }
  );
};

export const getPaperCaptureSubCategoryCode = async () => {
  return axios.get<GetVoOrderDetailsResponseDTO>(
    VirtualOpticianUrls.GET_PAPER_CAPTURE_VO_TOOL_ID,
    HeaderConfig()
  );
};

export const GetUserStoreDetails = (storeNumber: string) =>
  axios.get(
    VirtualOpticianUrls.STORE_LOCATOR_STORE_ID.replace("{0}", storeNumber),
    HeaderConfig()
  );

export const getVoOrderDataImages = async (queueId: number, userId: number) => {
  let url = VirtualOpticianUrls.GET_VO_ORDERS_DATA_IMAGES.replace(
    "{0}",
    `${queueId}`
  ).replace("{1}", `${userId}`);
  return axios.get(url, HeaderConfig());
};
