

export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const pendingCartUrlConstants = {
  GET_PENDING_CART_GRID_DATA: BASE_URL_REST_API + "order/StoreCart/{0}/Grid",
  DELETE_PENDING_CART_ITEMS: BASE_URL_REST_API + "order/StoreCart",
};
