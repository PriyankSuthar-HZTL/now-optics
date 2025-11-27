import { pendingCartUrlConstants } from "@/constants/pendingCart.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const getPendingCartGrid = async (
  storeId: string,
  params: any,
  filters: string
) =>
  await axios.get(
    pendingCartUrlConstants.GET_PENDING_CART_GRID_DATA.replace("{0}", storeId),
    { params: { ...params, filters }, ...HeaderConfig() }
  );

export const deletePendingCartItems = async (data: number[]) =>
  await axios.delete(pendingCartUrlConstants.DELETE_PENDING_CART_ITEMS, {
    data,
    ...HeaderConfig(),
  });
