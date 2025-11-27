import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { ExchangeMenuUrlConstants } from "@root/patient/src/constants/exchangeMenu.url.constants";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const getRemakeReasonApi = (id: string) => {
  return axios.get(
    ExchangeMenuUrlConstants.GET_REMAKE_REASON.replace("{0}", id.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const getProductTypeApi = () => {
  return axios.get(ExchangeMenuUrlConstants.GET_PRODUCT_TYPE, {
    ...HeaderConfig(),
  });
};

export const getBarcodeApi = (id: string, isRemake: string) => {
  return axios.get(
    ExchangeMenuUrlConstants.GET_BARCODE.replace(
      "{0}",
      isRemake.toString()
    ).replace("{1}", id.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const getPrescriptionApi = (
  id: string,
  type: string,
  isRemake: string,
  params: TableQueryParamsDTO,
  filter: string
) => {
  return axios.get(
    ExchangeMenuUrlConstants.GET_PRESCRIPTION.replace("{0}", id.toString())
      .replace("{1}", type.toString())
      .replace("{2}", isRemake.toString()),
    {
      params: { ...params, filters: filter },
      ...HeaderConfig(),
    }
  );
};

export const getRemakeExchangeApi = (id: string) => {
  return axios.get(
    ExchangeMenuUrlConstants.GET_RAMEAKE_EXCHANGE.replace("{0}", id.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const putIsHoldUnholdApi = (id: string, isHold: boolean) => {
  return axios.post(
    ExchangeMenuUrlConstants.PUT_ISHOLD_UNHOLD.replace(
      "{0}",
      id.toString()
    ).replace("{1}", isHold.toString()),
    {},
    HeaderConfig()
  );
};

export const viewAssociateRxPaperCapture = async (
  rxId: number,
  patientId: string
) =>
  await axios.get(
    ExchangeMenuUrlConstants.VIEW_ASSOCIATE_RX_PAPER_CAPTURE.replace(
      "{0}",
      patientId
    ).replace("{1}", rxId.toString()),
    HeaderConfig()
  );
