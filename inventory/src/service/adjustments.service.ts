import axios from "axios";
import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import { InventoryUrlConstants } from "@/constants/inventoryUrl.constant";
import {
  AdjustmentHistoryDTO,
  AdjustmentProductSearchDTO,
  AdjustmentProductTypeDropdownDTO,
  AdjustmentQuantityDTO,
  AdjustmentReasonDTO,
} from "@/types/adjustmentsStore.types";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";

export const getAdjustmentHistoryGrid = (filters: string, params: TableQueryParamsDTO): Promise<AdjustmentHistoryDTO> => {
  return axios.get(InventoryUrlConstants.GET_INVENTORY_ADJUSTMENT_HISTORY_GRID_DATA, {
    ...HeaderConfig(),
    params: {
      filters,
      ...params,
    },
  });
};

export const getAdjustmentHistoryStoreGrid = (
  storeId: string,
  filters: string,
  params: TableQueryParamsDTO
): Promise<AdjustmentHistoryDTO> => {
  return axios.get(InventoryUrlConstants.GET_INVENTORY_ADJUSTMENT_HISTORY_GRID_DATA, {
    ...HeaderConfig(),
    params: {
      filters,
      ...params,
      storeId,
    },
  });
};

export const getAdjustmentProductTypeDropdown = (): Promise<AdjustmentProductTypeDropdownDTO> => {
  return axios.get(InventoryUrlConstants.GET_INVENTORY_ADJUSTMENT_PRODUCT_TYPE_DROPDOWN, {
    ...HeaderConfig(),
  });
};

export const getAdjustmentReasons = (): Promise<AdjustmentReasonDTO> => {
  return axios.get(InventoryUrlConstants.GET_ADJUSTMENT_REASONS, {
    ...HeaderConfig(),
  });
};

export const getAdjustmentStock = (variant: string, storeId: string): Promise<AdjustmentQuantityDTO> => {
  return axios.get(InventoryUrlConstants.GET_ADJUSTMENT_STOCK.replace("{0}", variant).replace("{1}", storeId), {
    ...HeaderConfig(),
  });
};

export const getProductTypeSearch = (
  filterProductId: number,
  isFilterByCode: boolean,
  searchTerm: string
): Promise<AdjustmentProductSearchDTO> => {
  return axios.get(
    InventoryUrlConstants.GET_INVENTORY_ADJUSTMENT_PRODUCT_TYPE_SEARCH.replace("{0}", filterProductId.toString())
      .replace("{1}", isFilterByCode.toString())
      .replace("{2}", searchTerm),
    {
      ...HeaderConfig(),
    }
  );
};

export const postAdjustment = (
  storeId: string,
  id: number,
  adjustmentReasonId: number,
  adjustmentQuantity: number,
  remarks: string
): Promise<AdjustmentReasonDTO> => {
  const bodyParams = {
    StoreId: storeId,
    ProductVariantId: id,
    AdjustmentReasonId: adjustmentReasonId,
    Quantity: adjustmentQuantity,
    Remarks: remarks,
  };
  return axios.post(InventoryUrlConstants.POST_ADJUSTMENT, bodyParams, {
    ...HeaderConfig(),
  });
};
