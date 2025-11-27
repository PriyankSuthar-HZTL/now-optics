export const Permission = {
  PENDING_CART: {
    PAGE: ["Order_GetStoreAllCartDetails"],
    DELETE_CART: ["Order_DeleteStoreCart"],
  },
  CLOSING: {
    PAGE: ["Order_GetStoreClosingDetails"],
  },
  CLOSING_HISTORY: {
    PAGE: ["Order_GetStoreAllCartDetails"],
  },
  TERMINAL_CART_PERMISSION: ["Order_OverrideTerminalOnCart"],
  PENDING_WEB_ORDER: {
    PAGE: ["Order_GetPendingWebOrderGrid"],
    APPROVE_REJECT_ORDER: "Order_PendingWebOrderUpdate",
  },
};
