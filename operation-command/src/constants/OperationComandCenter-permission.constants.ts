export const Permission = {
  OPERATION_COMMAND_CENTER: {
    PAGE: ["Order_GetDataForOperationCommandCenter"],
    FILTERS: ["OrderSetup_GetAllDropdownActionsForOcc"],
    ACTION_BTN: [
      "OrderSetup_GetFrameMountList",
      "Order_GetOrderJobSheet",
      "Order_DownloadRxiFile",
    ],
    TRANSFER_MODAL: [
      "Order_TransferOrderFromStoreToDc",
      "Order_TransferTraceMount",
    ],
    PROXIMITY_MODAL: ["Order_GetProximityJobs", "Order_UpdateAcceptanceStatus"],
    STATUS_MODAL: ["Order_UpdateOrderStatusForOCC"],
    SCAN_VERIFY_MODAL: [
      "Order_AddLensScanDetails",
      "Order_TransferOrderToProximityStore",
      "Inventory_PerformInventoryAdjustment",
    ],
    ORDER_GROUP: [
      "Order_GetRefundAmount",
      "Order_GetReceiptByStoreUser",
      "order_GetAllGroupOrderPayment",
      "Order_GetOrderGroupPaymentDetails",
    ],
    RECEIPTS: [
      "Order_GetReceiptByStoreUser",
      "Order_GetOrderGroupPaymentDetails",
    ],
    ALERTS:[
      "PatientFile_GetAlerts"
    ],
    PAPER_CAPTURE: [ 
      "PatientFile_GetPatientPaperCapture",
    ],
    NET_SALES: [
      "Order_GetNetSalesForOcc"
    ],
    //Packaging Slip
    TABS: ["Order_GetAllPackingSlipForStore"],
    HISTORY_BTN: [
      "Order_GetPackingSlipById",
      "Order_GetAllPofOrderOnHoldList",
      "Order_ScanNewOrderNumber",
    ],
  },
};
