export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const InventoryUrlConstants = {
  GET_INVENTORY_COUNT_STORE_GRID_DATA:
    BASE_URL_REST_API + "inventory/cyclecount/grid/{*}",
  GET_INVENTORY_COUNT_DC_GRID_DATA:
    BASE_URL_REST_API + "inventory/cyclecount/grid",
  CREATE_SCHEDULE:
    BASE_URL_REST_API + "inventory/cyclecount/savemultiplecyclecount",
  GET_INVENTORY_ADJUSTMENT_HISTORY_GRID_DATA:
    BASE_URL_REST_API + "inventory/adjustment/grid",
  GET_INVENTORY_ADJUSTMENT_PRODUCT_TYPE_DROPDOWN:
    BASE_URL_REST_API + "inventory/productType/adjustment",
  GET_INVENTORY_ADJUSTMENT_PRODUCT_TYPE_SEARCH:
    BASE_URL_REST_API + "inventory/products/productType/{0}/{1}/{2}",
  GET_ADJUSTMENT_REASONS: BASE_URL_REST_API + "mastersetup/adjustmentReason",
  GET_ADJUSTMENT_STOCK:
    BASE_URL_REST_API + "inventory/products/stock/{0}/store/{1}",
  POST_ADJUSTMENT: BASE_URL_REST_API + "inventory/adjustment",
  GET_CYCLE_COUNT_STORE_DETAIL_GRID:
    BASE_URL_REST_API + "inventory/cyclecount/detail/grid/{*}",
  GET_CYCLE_COUNT_STORE_DETAILS:
    BASE_URL_REST_API + "inventory/cyclecount/detail/{*}",
  UPDATE_CYCLE_COUNT_DETAILS:
    BASE_URL_REST_API + "inventory/cyclecount/scan/{*}",
  UPDATE_CYCLE_COUNT_COMPLETE:
    BASE_URL_REST_API + "inventory/cyclecount/complete/{*}",
  RESCHEDULE_CYCLE_COUNT: BASE_URL_REST_API + "inventory/cyclecount",
  UPDATE_CYCLE_COUNT_CANCEL:
    BASE_URL_REST_API + "inventory/cyclecount/cancel/{*}",
  UPDATE_CYCLE_COUNT_OVERRIDE:
    BASE_URL_REST_API + "inventory/cyclecount/override/{*}",
  UPDATE_CYCLE_COUNT_IGNORE:
    BASE_URL_REST_API + "inventory/cyclecount/ignore/{*}",
  BULK_CANCEL:
    BASE_URL_REST_API +
    "inventory/cycleCount/bulkCancel?cycleCountStoreIds={0}",
  PRODUCT_SEARCH: BASE_URL_REST_API + "inventory/masterProducts/lens/{0}",
  UPDATE_COUNT: BASE_URL_REST_API + "inventory/cyclecount/updateScanQuantity",

  GET_REPLENISHMENT_GRID:
    BASE_URL_REST_API + "inventory/replenishment/request/grid",
  GET_REPLENISHMENT_DETAILS_BY_ID:
    BASE_URL_REST_API + "inventory/replenishment/requestdetail/{0}",
  GET_HOYA_CONFIGURATION_GRID:
    BASE_URL_REST_API + "inventory/replenishment/hoyafrequency/grid",
  GET_HOYA_CONFIGURATION_BY_ID:
    BASE_URL_REST_API + "inventory/replenishment/hoyafrequency/{0}",
  UPDATE_HOYA_FREQ_BY_ID:
    BASE_URL_REST_API + "inventory/replenishment/hoyafrequency",
  GET_REPLENISHMENT_DETAILS_GRID_BY_ID:
    BASE_URL_REST_API + "inventory/replenishment/requestdetail/grid/{0}",
  CANCEL_REPLENISHMENT_REQUEST:
    BASE_URL_REST_API + "inventory/replenishment/request/{0}",
  GET_REPLENISHMENT_VENDORS:
    BASE_URL_REST_API + "inventory/replenishment/vendor",
  GET_REPLENISHMENT_STATUS_LIST:
    BASE_URL_REST_API +
    "mastersetup/masterlookup/type/ReplenishmentRequestStatusType",
  UPDATE_RECEIVED_QUANTITY_TO_SHIPPED_QUANTITY:
    BASE_URL_REST_API + "inventory/replenishment/updatereceivedquantity/{0}",
  REQUEUE_REPLENISHMENT:
    BASE_URL_REST_API + "inventory/replenishmentRequest/requeue",
  REPLENISHMENT_REQUEST_PRODUCT_FILTER:
    BASE_URL_REST_API + "inventory/replenishmentRequest/{0}/productvariant/{1}",
  UPDATE_REPLENISHMENT_ITEM:
    BASE_URL_REST_API + "inventory/replenishment/replenishmentRequestDetail",
  RETURN_TO_CREDIT_GRID: BASE_URL_REST_API + "inventory/returntocredit/grid",
  RETURN_TO_CREDIT_ALL_CANCELLED_ORDERS:
    BASE_URL_REST_API + "inventory/ReturnToCredit/{0}/CancelledOrders/{1}",
  PRODUCTS_LIST_FROM_ORDER_NUMBER_ID:
    BASE_URL_REST_API + "inventory/ReturnToCredit/OrderDetails/{0}",
  SAVE_RETURN_TO_CREDIT: BASE_URL_REST_API + "inventory/ReturnToCredit",
  GET_RETURN_FORM_DETAILS_BY_ID:
    BASE_URL_REST_API + "inventory/ReturnToCredit/Details/{0}",
  UPDATE_RETURN_TO_CREDIT:
    BASE_URL_REST_API + "inventory/ReturnToCredit/UpdateReturnToCredit",
  UPDATE_QTY:
    BASE_URL_REST_API + "inventory/returnToCredit/returnToCreditDetail",
  DELETE_RETURN_TO_CREDIT_ROW:
    BASE_URL_REST_API + "inventory/ReturnToCredit/{0}",
  GET_STORE_DROPDOWN: BASE_URL_REST_API + "storesetup/Store/{0}",
  SUBMIT_RETURN_TO_CREDIT:
    BASE_URL_REST_API + "inventory/returnToCredit/submitRequest",
  UPDATE_HILCO_QUANTITY:
    BASE_URL_REST_API + "inventory/Replenishment/Hilco/updateQuantity",
};
