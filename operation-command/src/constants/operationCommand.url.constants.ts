export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const OperationCommandUrlConstants = {
  OP_COMMAND_CENTER_GRID: BASE_URL_REST_API + "order/OpCommandCenter/{0}/grid",
  GET_PROXIMITY_JOBS:
    BASE_URL_REST_API + "order/OpCommandCenter/proximityJobs/{0}/grid",
  GET_ALL_DROPDOWN_ACTIONS_FOR_OCC:
    BASE_URL_REST_API + "orderSetup/operationCommandCenter/actions",
  OP_COMMAND_CENTER_JOB_ACCEPTANCE:
    BASE_URL_REST_API + "Order/OpCommandCenter/proximityJobs",
  OP_COMMAND_CENTER_DAMAGE_LENS:
    BASE_URL_REST_API + "Order/OpCommandCenter/damagedSpectacle",
  OP_COMMAND_CENTER_LENS_AND_FRAME_DETAILS:
    BASE_URL_REST_API + "order/OpCommandCenter/order/{0}",
  OP_COMMAND_CENTER_PROXIMITY_STORE:
    BASE_URL_REST_API + "Order/OpCommandCenter/proximityStore/{0}/{1}/grid",
  OP_COMMAND_CENTER_TRANSFER_PROXIMITY_STORE:
    BASE_URL_REST_API + "order/OpCommandCenter/proximityJobs/transfer",
  OP_COMMAND_CENTER_GET_EDIT_MOUNT:
    BASE_URL_REST_API + "orderSetup/operationCommandCenter/frameMounts",
    OP_COMMAND_CENTER_GET_ALLOWED_STATUS:
    BASE_URL_REST_API + "order/OpCommandCenter/status/allowed/{0}",
  OP_COMMAND_CENTER_SAVE_EDIT_MOUNT:
    BASE_URL_REST_API + "order/OpCommandCenter/frameMount",
  OP_COMMAND_CENTER_ADJUST_INVENTORY:
    BASE_URL_REST_API + "inventory/adjustment",
  OP_COMMAND_CENTER_GET_ADJUSTMENT_REASON:
    BASE_URL_REST_API + "mastersetup/adjustmentReason",
  OP_COMMAND_CENTER_GET_TRANSFER:
    BASE_URL_REST_API + "order/OpCommandCenter/dcList/{0}",
  OP_COMMAND_CENTER_GET_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}",
  OP_COMMAND_CENTER_GET_DESTINATION:
    BASE_URL_REST_API + "order/OpCommandCenter/dcList/cdc",
  OP_COMMAND_CENTER_SAVE_JOB_TRACE_MOUNT:
    BASE_URL_REST_API + "order/OpCommandCenter/transferTraceMount",
  OP_COMMAND_CENTER_SAVE_LENS_SCAN:
    BASE_URL_REST_API + "order/OpCommandCenter/lensScan",
  OP_COMMAND_CENTER_SAVE_JOB_TRANSFER:
    BASE_URL_REST_API + "order/OpCommandCenter/transferJob/dc",
  OP_COMMAND_CENTER_DOWNLOAD_RXI:
    BASE_URL_REST_API + "Order/OpCommandCenter/{0}",
  OP_COMMAND_CENTER_CHANGE_STATUS:
    BASE_URL_REST_API + "order/OpCommandCenter/order/status",
  OP_COMMAND_CENTER_GET_STATUS_HISTORY:
    BASE_URL_REST_API + "order/OpCommandCenter/status/history/{0}?storeId={1}",
  OP_COMMAND_CENTER_GET_DAMAGE_LENS_REASON:
    BASE_URL_REST_API + "mastersetup/masterlookup/LensBreakageReason",
    PATIENT_GET_RECEIPT: BASE_URL_REST_API + "order/user/receipts/{0}",
    PATIENT_GET_ALL_JOBSHEETS: BASE_URL_REST_API + "Order/OrderJobSheet",
    PATIENT_ADVANCED_SEARCH: BASE_URL_REST_API + "patient/Search",
  OP_COMMAND_HOURLY_CASH_COLLECTED: BASE_URL_REST_API + "order/OpCommandCenter/{0}/netSales",
  OP_GET_SHIPPING_ADDRESS: BASE_URL_REST_API + "order/GetPatientShippingAddressForOrder/{0}",
  UPDATE_SHIPPING_MODE: BASE_URL_REST_API + "order/UpdateOrderShippingAddress/{0}",
  GET_SHIPPING_MODE_MASTER_LOOKUP: BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderGroupShippingMode",
  GET_DATE_FILTER_MODE_MASTER_LOOKUP: BASE_URL_REST_API + "mastersetup/masterlookup/type/OCCDateFilterOptions",
  GET_EMPLOYEE_LIST_DATA: BASE_URL_REST_API + "usersetup/user/grid?showDeleted=false&pageNumber=1&pageSize=100&sortField=Id&sortDescending=true&filters=DefaultStore:eq:{0}"
};
