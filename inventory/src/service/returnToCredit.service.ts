import { InventoryUrlConstants } from "@/constants/inventoryUrl.constant";
import { ReturnToCreditGridResponse } from "@/types/returnCredit.types";
import { SaveReturnToCreditDTO, UpdateQtyDTO } from "@/types/types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const GetReturnToCreditGrid = (
  params: TableQueryParamsDTO,
  storeId?: number
) => {
  return axios.get<ReturnToCreditGridResponse>(
    InventoryUrlConstants.RETURN_TO_CREDIT_GRID,
    {
      ...HeaderConfig(),
      params: {
        ...params,
        storeId,
      },
    }
  );
};

export const getOrderNumberAutoCompleteOptions = (
  storeId: string,
  orderNumber: string
) => {
  return axios.get(
    InventoryUrlConstants.RETURN_TO_CREDIT_ALL_CANCELLED_ORDERS.replace(
      "{0}",
      storeId
    ).replace("{1}", orderNumber),
    { ...HeaderConfig() }
  );
};

export const getProductsListFromOrderNumberId = (id: number) => {
  return axios.get(
    InventoryUrlConstants.PRODUCTS_LIST_FROM_ORDER_NUMBER_ID.replace(
      "{0}",
      id.toString()
    ),
    { ...HeaderConfig() }
  );
};

export const saveReturnToCredit = (data: SaveReturnToCreditDTO) => {
  return axios.post(
    InventoryUrlConstants.SAVE_RETURN_TO_CREDIT,
    data,
    HeaderConfig()
  );
};

export const getReturnFormDetailsById = (id: number) => {
  return axios.get(
    InventoryUrlConstants.GET_RETURN_FORM_DETAILS_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    { ...HeaderConfig() }
  );
};

export const updateReturnToCredit = (id: number, date: string) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_RETURN_TO_CREDIT,
    {
      Id: id,
      ShippedDate: date,
    },
    { ...HeaderConfig() }
  );
};

export const updateQty = (data: UpdateQtyDTO) => {
  return axios.put(InventoryUrlConstants.UPDATE_QTY, data, {
    ...HeaderConfig(),
  });
};

export const deleteReturnToCreditRowById = (id: number) => {
  return axios.delete(
    InventoryUrlConstants.DELETE_RETURN_TO_CREDIT_ROW.replace(
      "{0}",
      id.toString()
    ),
    { ...HeaderConfig() }
  );
};

export const GetStoreDropdown = (storeId: string) => {
  return axios.get(
    InventoryUrlConstants.GET_STORE_DROPDOWN.replace("{0}", storeId),
    HeaderConfig()
  );
};

export const submitReturnToCredit = (id: number) => {
  return axios.put(
    InventoryUrlConstants.SUBMIT_RETURN_TO_CREDIT,
    {
      ReturnFormId : id
    },
    HeaderConfig()
  );
}