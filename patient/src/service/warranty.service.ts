import { WarrantyUrlConstants } from "@/constants/warranty.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const getAvailableWarrantyByOrderId = async (orderId: string) =>
  await axios.get(
    WarrantyUrlConstants.GET_AVAILABLE_WARRANTY.replace("{0}", orderId),
    {
      ...HeaderConfig(),
    }
  );

export const getProductTypeApi = () => {
  return axios.get(WarrantyUrlConstants.GET_PRODUCT_TYPE, {
    ...HeaderConfig(),
  });
};

export const getBarcodeApi = (id: string, isRemake: string) => {
  return axios.get(
    WarrantyUrlConstants.GET_BARCODE.replace(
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
    WarrantyUrlConstants.GET_PRESCRIPTION.replace("{0}", id.toString())
      .replace("{1}", type.toString())
      .replace("{2}", isRemake.toString()),
    {
      params: { ...params, filters: filter },
      ...HeaderConfig(),
    }
  );
};

export const getLensSelectionData = (variantNumber: string) => {
  return axios.get(
    WarrantyUrlConstants.GET_LENS_SELECTION_URL.replace("{0}", variantNumber),
    HeaderConfig()
  );
};

export const getProductPrice = (
  data: any,
  captchaToken?: string | null | undefined
) => {
  return axios.post(WarrantyUrlConstants.GET_PRODUCT_PRICE, data, {
    headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
  });
};

export const getOrderDetails = (id: string) => {
  return axios.get(
    WarrantyUrlConstants.GET_ORDER_DETAILS.replace("{0}", id.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const getProductDetail = (id: string, storeId: string) => {
  return axios.get(
    WarrantyUrlConstants.GET_PRODUCT_DETAIL.replace("{0}", id).replace(
      "{1}",
      storeId
    ),
    HeaderConfig()
  );
};

export const getCurrentStoreStockQuantity = async (
  productVariantId: string,
  storeId: string
) =>
  await axios.get(
    WarrantyUrlConstants.GET_CURRENT_STORE_STOCK_QUANTITY.replace(
      "{0}",
      productVariantId
    ).replace("{1}", storeId),
    HeaderConfig()
  );
