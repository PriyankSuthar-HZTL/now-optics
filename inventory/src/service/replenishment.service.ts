import axios from "axios";
import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import { InventoryUrlConstants } from "@/constants/inventoryUrl.constant";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import {
  HoyaConfigurationGridDTO,
  ReplenishmentGridDTO,
} from "@/types/replenishment.types";

export const getReplenishmentGrid = (
  filters: string,
  params: TableQueryParamsDTO,
  orderNumber: string
): Promise<ReplenishmentGridDTO> => {
  return axios.get(InventoryUrlConstants.GET_REPLENISHMENT_GRID, {
    params: {
      filters,
      orderNumber,
      ...params,
    },
    ...HeaderConfig(),
  });
};

export const getReplenishmentGridByStoreId = (
  storeId: string,
  filters: string,
  params: TableQueryParamsDTO,
  orderNumber: string
): Promise<ReplenishmentGridDTO> => {
  return axios.get(InventoryUrlConstants.GET_REPLENISHMENT_GRID, {
    params: {
      filters,
      ...params,
      orderNumber,
      storeId,
    },
    ...HeaderConfig(),
  });
};

export const getHoyaConfigurationGrid = (
  filters: string,
  params: TableQueryParamsDTO
): Promise<HoyaConfigurationGridDTO> => {
  return axios.get(InventoryUrlConstants.GET_HOYA_CONFIGURATION_GRID, {
    params: {
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });
};

export const getHoyaConfigurationById = (id: number) => {
  return axios.get(
    InventoryUrlConstants.GET_HOYA_CONFIGURATION_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    {
      ...HeaderConfig(),
    }
  );
};

export const updateHoyaConfigurationFreqById = (
  id: number,
  hoyaFreq: number,
  hilcoFreq: number
) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_HOYA_FREQ_BY_ID,
    {
      Id: id,
      FrequencyEstHour: hoyaFreq,
      HilcoFrequencyEstHour: hilcoFreq,
    },
    HeaderConfig()
  );
};

export const getReplenishmentDetailsById = (id: number) => {
  return axios.get(
    InventoryUrlConstants.GET_REPLENISHMENT_DETAILS_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    {
      ...HeaderConfig(),
    }
  );
};

export const getReplenishmentDetailsGridById = (
  id: number,
  params: TableQueryParamsDTO
) => {
  return axios.get(
    InventoryUrlConstants.GET_REPLENISHMENT_DETAILS_GRID_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    {
      ...HeaderConfig(),
      params,
    }
  );
};

export const cancelReplenishmentRequest = (id: number) => {
  return axios.put(
    InventoryUrlConstants.CANCEL_REPLENISHMENT_REQUEST.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const getVendorDropdownList = () => {
  return axios.get(InventoryUrlConstants.GET_REPLENISHMENT_VENDORS, {
    ...HeaderConfig(),
  });
};

export const getStatusDropdownList = () => {
  return axios.get(InventoryUrlConstants.GET_REPLENISHMENT_STATUS_LIST, {
    ...HeaderConfig(),
  });
};

export const updateReceivedQuantity = (id: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_RECEIVED_QUANTITY_TO_SHIPPED_QUANTITY.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};

export const requeueReplenishment = (id: number) => {
  return axios.put(
    InventoryUrlConstants.REQUEUE_REPLENISHMENT,
    {
      RequestId: id,
    },
    HeaderConfig()
  );
};

export const getReplenishmentRequestProductFilter = (
  id: number,
  text: string
) => {
  return axios.get(
    InventoryUrlConstants.REPLENISHMENT_REQUEST_PRODUCT_FILTER.replace(
      "{0}",
      id.toString()
    ).replace("{1}", text),
    { ...HeaderConfig() }
  );
};

export const updateReplenishmentItem = (id: number, variantId: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_REPLENISHMENT_ITEM,
    {
      Id: id,
      ProductVariantId: variantId,
    },
    HeaderConfig()
  );
};

export const updateHilcoQuantity = (
  requestedDetailId: number,
  productVaruantId: number,
  quantity: number
) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_HILCO_QUANTITY,
    {
      RequestDetailId: requestedDetailId,
      ProductVariantId: productVaruantId,
      Quantity: quantity,
    },
    HeaderConfig()
  );
};
