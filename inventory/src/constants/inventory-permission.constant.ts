const Permissions = {
  INVENTORY_ADJUSTMENT: {
    ADD: "Inventory_PerformInventoryAdjustment",
    PAGE: ["Inventory_GetInventoryAdjustmentHistory"],
  },
  INVENTORY_REPLENISHMENT: {
    VIEW_DETAILS: "Inventory_GetReplenishmentRequestDetailById",
    HOYA_FREQ_VIEW: "Inventory_GetAllReplenishmentFrequencies",
    HOYA_FREQ_EDIT: "Inventory_UpdateFrequency",
    CANCEL: "Inventory_CancelRequest",
    SHIPPED_TO_RECEIVED: "Inventory_MoveShippedQuantityToReceiveQuantity",
    PAGE: ["Inventory_GetAllReplenishmentRequests"],
  },
  INVENTORY_COUNT_DC: {
    VIEW: "Inventory_GetCycleCountDetailById",
    ADD: "Inventory_SaveCycleCount",
    DELETE: "Inventory_CycleCountCancel",
    RESCHEDULE: "Inventory_SaveCycleCount",
    CANCEL: "Inventory_CycleCountCancel",
    OVERRIDE: "Inventory_CycleCountOverride",
    IGNORE: "Inventory_CycleCountIgnore",
    PAGE: ["Inventory_GetAllCycleCount"],
  },

  INVENTORY_COUNT_STORE: {
    VIEW: "Inventory_GetCycleCountDetailById",
    SCAN: "Inventory_UpdateCycleCountStoreDetail",
    COMPLETE: "Inventory_CycleCountComplete",
    PAGE: ["Inventory_GetCycleCountDetailsByStoreId"],
  },
  RETURN_TO_CREDIT : {
    // TODO: Add permissions for Return to Credit
  }
};
export default Permissions;
