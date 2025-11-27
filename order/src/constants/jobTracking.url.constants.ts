export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const JobTrackingUrlConstants = {
  GET_ORDER_STATUS: BASE_URL_REST_API + "order/jobTracking/orderStatuses",
  POST_VERIFY_ORDER_TRAY_NUMBER:
    BASE_URL_REST_API + "order/jobTracking/validateOrderStatus",
  POST_UPDATE_STATUS: BASE_URL_REST_API + "order/jobTracking/updateOrderStatus",
  GET_UPDATE_STATUS_GRID:
    BASE_URL_REST_API +
    "order/jobTracking/orderStatusUpdate/batchDetailsGrid/{0}",
  GET_DISTRIBUTION_CENTER:
    BASE_URL_REST_API + "order/jobTracking/distributionCenters",
  GET_JOB_TRACKING_PARENT_TABLE:
    BASE_URL_REST_API + "order/jobTracking/dcAssignedOrdersGrid",
  GET_ORDER_STATUS_TABLE:
    BASE_URL_REST_API + "order/jobTracking/orderStatusHistoryGrid/{0}",
  GET_JOBSHEET_PRODUCT_ORDER: BASE_URL_REST_API + "order/OrderJobSheet/{0}",
  GET_DC_LIST: BASE_URL_REST_API + "orderSetup/distributionCenter/dropdown",
  GET_JOB_TRANSFER_LIST: BASE_URL_REST_API + "order/jobtransfer/grid",
  POST_JOB_TRANSFER: BASE_URL_REST_API + "order/jobtransfer",
  GET_JOB_HISTORY: BASE_URL_REST_API + "order/jobtransfer/log/grid",
      PATIENT_GET_ALL_JOBSHEETS: BASE_URL_REST_API + "Order/OrderJobSheet",
  
};
