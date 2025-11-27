import { reorderProductOrderLineItemDTO, reorderProductsDTO, selectedReorderProductsDTO } from "@/types/easyReorder.types";


function findByEyeCode(
  items: reorderProductOrderLineItemDTO[],
  eye: string
): reorderProductOrderLineItemDTO | undefined {
  return items.find((item) => item.EyeCode.toLowerCase() === eye);
}

export function mapOrdersToSelectedProducts(
  orders: reorderProductsDTO[]
): selectedReorderProductsDTO[] {
  return orders.map((order) => {
    const base: selectedReorderProductsDTO = {
      orderId: order.Id.toString(),
      productType: order.OrderTypeCode,
      isSelected: false,

      // Quantities
      rightEyeQuantity: 1,
      leftEyeQuantity: 1,
      otcQuantity: 1,
      frequency: 0,
      availableFrequencies: [],
      savingsPercentage: null,

      // Defaults
      leftEyeId: 0,
      rightEyeId: 0,
      leftEyeMasterProductId: undefined,
      rightEyeMasterProductId: undefined,
      otcMasterProductId: undefined,
      leftEyeProductName: "",
      rightEyeProductName: "",
      otcProductName: "",
      leftEyePrice: 0,
      rightEyePrice: 0,
      otcPrice: 0,
    };

    if (order.OrderTypeCode === "CL") {
      const leftItem = findByEyeCode(order.OrderLineItems, "left");
      const rightItem = findByEyeCode(order.OrderLineItems, "right");

      return {
        ...base,
        leftEyeId: leftItem?.EyeId || 0,
        rightEyeId: rightItem?.EyeId || 0,
        leftEyeMasterProductId: leftItem?.MasterProductId,
        rightEyeMasterProductId: rightItem?.MasterProductId,
        leftEyeProductName: leftItem?.ProductName || "",
        rightEyeProductName: rightItem?.ProductName || "",
        leftEyePrice: leftItem?.Price || 0,
        rightEyePrice: rightItem?.Price || 0,
      };
    }

    if (order.OrderTypeCode === "OC") {
      const otcItem = order.OrderLineItems[0];
      return {
        ...base,
        otcMasterProductId: otcItem?.MasterProductId,
        otcProductName: otcItem?.ProductName || "",
        otcPrice: otcItem?.Price || 0,
      };
    }

    return base;
  });
}
