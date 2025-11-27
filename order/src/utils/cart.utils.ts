import {
  orderTypeCode,
  productTypeCode,
} from "@root/order/src/constants/productDetail.constants";
import { addToCartInitialPayload } from "@root/host/src/constants/order-common.constant";
import {
  EasyReorderDataDetails,
  FrequencyDTO,
  ProductDetailType,
  ProductDetailVariantType,
} from "@root/order/src/types/ProductDetail.types";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { getLineItemsArray } from "./common.utils";
import {
  CartData,
  CartOrder,
  LineItem,
  Prescription,
} from "@root/order/src/types/Cart.types";
import { ORDERTYPECODES } from "@root/order/src/constants/pendingCart.constants";
import { ORDER_STATUS } from "@root/order/src/constants/cart.constants";
import {
  BundleItemColorsProps,
  BundleLevelColorsProps,
} from "@root/order/src/types/lensSelection.type";

export const getVooToolData = (
  isSingleVision: boolean | undefined = undefined
) => {
  const data: any = {};
  // vooTool data mapping
  data.LeftEyeProgressive = localStorage.getItem("left_eye_progressive");
  data.RightEyeProgressive = localStorage.getItem("right_eye_progressive");
  data.LeftEyeBiFocal = localStorage.getItem("left_eye_bifocal");
  data.RightEyeBiFocal = localStorage.getItem("right_eye_bifocal");
  data.RightPd = localStorage.getItem("right_pd");
  data.LeftPd = localStorage.getItem("left_pd");
  data.RightOCHt = localStorage.getItem("right_oc_ht");
  data.LeftOCHt = localStorage.getItem("left_oc_ht");

  if (isSingleVision === true) {
    data.LeftEyeProgressive = null;
    data.RightEyeProgressive = null;
  }
  if (isSingleVision === false) {
    data.RightOCHt = null;
    data.LeftOCHt = null;
  }

  return data;
};

export const removeVooToolData = () => {
  localStorage.removeItem("left_eye_progressive");
  localStorage.removeItem("right_eye_progressive");
  localStorage.removeItem("left_eye_bifocal");
  localStorage.removeItem("right_eye_bifocal");
  localStorage.removeItem("right_pd");
  localStorage.removeItem("left_pd");
  localStorage.removeItem("pdimg");
  localStorage.removeItem("shimg");
  localStorage.removeItem("left_eye_threshold_image");
  localStorage.removeItem("right_eye_threshold_image");
  localStorage.removeItem("right_oc_ht");
  localStorage.removeItem("left_oc_ht");
};

export const addPofData = (data: any) => {
  localStorage.setItem("pofFrameData", JSON.stringify(data));
};

export const modifyAddToCartData = async (
  productData: ProductDetailType | null,
  productDataId: string,
  prescriptionData: any,
  patientId?: string,
  selectedVarient?: ProductDetailVariantType,
  //TODO: update the type of lens material data after gettinf confirmation
  userLensMaterialSelection?: any,
  selectedPrescriptionId?: number,
  userType?: string,
  isFrameOnly?: boolean,
  qty?: number,
  orderTypeCodeOTC?: string,
  orderCategoryCode?: string,
  contactBoxSelection?: {
    [type: string]: number;
  },
  masterProductIds?: number[],
  variantId?: {
    leftVariantId: number | null;
    rightVariantId: number | null;
  },
  easyReorderData?: EasyReorderDataDetails | null,
  warningAlertForEasyReorder?: string,
  selectedEasyReorderFrequency?: FrequencyDTO | null
) => {
  //TODO: Update data type after getting lens type data in cart data
  let data: any = JSON.parse(JSON.stringify(addToCartInitialPayload));
  data.PatientId = patientId;

  const selectedStoreData = localStorage.getItem("selectedStore");
  const selectedRxData = JSON.parse(
    localStorage.getItem("addNewPrescriptionData") || "{}"
  );

  if (selectedStoreData && userType === USER_TYPE.ASSOCIATE) {
    const selectedStore = JSON.parse(selectedStoreData);

    data.CreatedForStoreId = selectedStore.Id;
    data.CreatedByStoreId = selectedStore.Id;
  }

  //TODO: Order category ID will be prent in product data
  data.OrderCategoryCode = orderCategoryCode || "N";
  data.RxId = selectedPrescriptionId;

  data.Orders[0].OrderTypeCode = orderTypeCodeOTC
    ? orderTypeCodeOTC
    : isFrameOnly
    ? orderTypeCode.OTC.code
    : productData?.ProductType;

  data.Orders[0].OrderCategoryCode = "N";

  data.Orders[0].LineItems = [];
  //Creating Line items
  if (selectedRxData?.rxOverrideTypeId) {
    data.Orders[0].RxOverrideTypeId = selectedRxData?.rxOverrideTypeId;
  }
  let lineItem: any = {};

  lineItem.ProductVariantId =
    selectedVarient?.Id || productData?.ContactLensDetail?.VariantNumber;
  lineItem.MasterProductId =
    productData?.FrameDetail?.MasterProductId ||
    productData?.ContactLensDetail?.MasterProductId ||
    productData?.OtcDetail?.MasterProductId;
  lineItem.Quantity = qty ? qty : 1;

  //SPECTACLE case
  if (productData?.ProductType === productTypeCode.FRAME) {
    data.Orders[0].LineItems = getLineItemsArray(masterProductIds || []);
  } else {
    if (productData?.ProductType === orderTypeCode.CONTACT.code) {
      data.Orders[0].LineItems = [];
      if (contactBoxSelection && contactBoxSelection.left > 0) {
        lineItem.Quantity = contactBoxSelection?.left;
        lineItem.ProductVariantId = variantId?.leftVariantId
          ? variantId?.leftVariantId
          : lineItem.ProductVariantId;
        lineItem.Eye = "left";
        data.Orders[0].LineItems = [
          ...data.Orders[0].LineItems,
          { ...lineItem },
        ];
      }
      if (contactBoxSelection && contactBoxSelection.right > 0) {
        lineItem.Quantity = contactBoxSelection?.right;
        lineItem.ProductVariantId = variantId?.rightVariantId
          ? variantId?.rightVariantId
          : lineItem.ProductVariantId;
        lineItem.Eye = "right";
        data.Orders[0].LineItems = [
          ...data.Orders[0].LineItems,
          { ...lineItem },
        ];
      }
    } else {
      data.Orders[0].LineItems.push(lineItem);
    }
  }
  data.Orders[0].Prescription = {};
  if (prescriptionData && !selectedPrescriptionId) {
    data.Orders[0].Prescription.PatientPaperCaptureId =
      prescriptionData?.PatientPaperCaptureId
        ? prescriptionData?.PatientPaperCaptureId
        : "";
    data.Orders[0].Prescription.CartPrescriptionPaperCaptureId =
      prescriptionData?.CartPrescriptionPaperCaptureId;
    data.Orders[0].Prescription.IsSpectacleRx = prescriptionData?.IsSpectacleRx;
    data.Orders[0].Prescription.ExpirationDate =
      prescriptionData?.ExpirationDate;
    data.Orders[0].Prescription.RightSphere =
      prescriptionData?.RightEyeEntity?.Sphere;
    data.Orders[0].Prescription.LeftSphere =
      prescriptionData?.LeftEyeEntity?.Sphere;
    data.Orders[0].Prescription.RightAddPowerText =
      prescriptionData?.RightEyeEntity?.AddPowerText;
    data.Orders[0].Prescription.LeftAddPowerText =
      prescriptionData?.LeftEyeEntity?.AddPowerText;
    data.Orders[0].Prescription.RightCylinder =
      prescriptionData?.RightEyeEntity?.Cylinder;
    data.Orders[0].Prescription.LeftCylinder =
      prescriptionData?.LeftEyeEntity?.Cylinder;
    data.Orders[0].Prescription.RightAxis =
      prescriptionData?.RightEyeEntity?.Axis;
    data.Orders[0].Prescription.LeftAxis =
      prescriptionData?.LeftEyeEntity?.Axis;

    data.Orders[0].Prescription.LeftBrandId =
      prescriptionData?.LeftEyeEntity?.BrandId;
    data.Orders[0].Prescription.LeftDiameter =
      prescriptionData?.LeftEyeEntity?.Diameter;
    data.Orders[0].Prescription.LeftBaseCurve =
      prescriptionData?.LeftEyeEntity?.BaseCurve;

    data.Orders[0].Prescription.RightAdd =
      prescriptionData?.RightEyeEntity?.Add;
    data.Orders[0].Prescription.LeftAdd = prescriptionData?.LeftEyeEntity?.Add;
    data.Orders[0].Prescription.RightMonoPd =
      prescriptionData?.RightEyeEntity?.MonoPd;
    data.Orders[0].Prescription.LeftMonoPd =
      prescriptionData?.LeftEyeEntity?.MonoPd;
    data.Orders[0].Prescription.RightPin =
      prescriptionData?.RightEyeEntity?.Pin;
    data.Orders[0].Prescription.LeftPDown =
      prescriptionData?.LeftEyeEntity?.PDown;
    data.Orders[0].Prescription.RightPDown =
      prescriptionData?.RightEyeEntity?.PDown;
    data.Orders[0].Prescription.LeftPout =
      prescriptionData?.LeftEyeEntity?.Pout;
    data.Orders[0].Prescription.RightPout =
      prescriptionData?.RightEyeEntity?.Pout;
    data.Orders[0].Prescription.LeftPin = prescriptionData?.LeftEyeEntity?.Pin;
    data.Orders[0].Prescription.RightPup =
      prescriptionData?.RightEyeEntity?.Pup;
    data.Orders[0].Prescription.LeftPup = prescriptionData?.LeftEyeEntity?.Pup;
    data.Orders[0].Prescription.RightBrandId =
      prescriptionData?.RightEyeEntity?.BrandId;
    data.Orders[0].Prescription.RightDiameter =
      prescriptionData?.RightEyeEntity?.Diameter;
    data.Orders[0].Prescription.RightBaseCurve =
      prescriptionData?.RightEyeEntity?.BaseCurve;
  } else if (selectedPrescriptionId) {
    data.Orders[0].Prescription.PrescriptionId = selectedPrescriptionId;
  } else {
    data.Orders[0].Prescription = null;
  }

  if (!userType) {
    data.id = localStorage.getItem("guestCartId");
    data.OrderCategoryCode = "N";
  }
  //INFO: comment for now
  const vooToolData = getVooToolData();
  const voPatientPaperCaptureIDs = localStorage.getItem(
    "VoPatientPaperCaptureIDs"
  );

  data.Orders[0] = {
    ...data.Orders[0],
    ...vooToolData,
    VoPatientPaperCaptureIDs: voPatientPaperCaptureIDs
      ? JSON.parse(voPatientPaperCaptureIDs)
      : [],
  };

  if (
    productData?.ProductType === productTypeCode.CONTACT ||
    productData?.ProductType === "OC"
  ) {
    data.Orders[0].IsEligibleForOrderSubscription =
      easyReorderData && !warningAlertForEasyReorder ? true : false;
    data.Orders[0].IsSubscriptionOrder =
      !warningAlertForEasyReorder && selectedEasyReorderFrequency
        ? true
        : false;
    data.Orders[0].OrderSubscriptionFrequency =
      !warningAlertForEasyReorder && selectedEasyReorderFrequency
        ? selectedEasyReorderFrequency.MonthValue
        : null;
  }

  return data;
};

export const revertCartPrescriptionDataToExpectedDTO = (data: any) => {
  const mapping: {
    [key: string]: { right: string; left: string };
  } = {
    sphere: {
      right: data?.RightSphere,
      left: data?.LeftSphere,
    },
    cylinder: {
      right: data?.RightCylinder,
      left: data?.LeftCylinder,
    },
    axis: {
      right: data?.RightAxis,
      left: data?.LeftAxis,
    },
    add: {
      right: data?.RightAdd,
      left: data?.LeftAdd,
    },
    prism_in_out: {
      right: data?.RightPin,
      left: data?.LeftPin,
    },
    prism_up_down: {
      right: data?.RightPup,
      left: data?.LeftPup,
    },
    monopd: {
      right: data?.RightMonoPd,
      left: data?.LeftMonoPd,
    },
  };

  return mapping;
};

// Function to check if all keys under the Prescription object are null
function areAllKeysNull(prescription: Prescription): boolean {
  for (const key in prescription) {
    if (prescription[key] !== null) {
      return false;
    }
  }
  return true;
}

export const cartValidator = (cartData: CartData) => {
  const cartValidatorResponse = {
    isValid: true,
    message: "",
  };
  for (const order of cartData?.CartOrders) {
    const orderTypeCode = order.OrderTypeCode;
    const prescription = order.Prescription;

    // Check if OrderTypeCode is "SP" or "CL" and Prescription is null or all keys of Prescription object are null
    if (
      (orderTypeCode === ORDERTYPECODES.Spectacle.code ||
        orderTypeCode === ORDERTYPECODES.Contacts.code) &&
      (!prescription || areAllKeysNull(prescription))
    ) {
      cartValidatorResponse.isValid = false;
      cartValidatorResponse.message =
        "Please attach prescription before checkout";
      return cartValidatorResponse; // Cart is invalid
    }

    // Check if OrderTypeCode is "CL" and every line item has a valid Product Varaint Id
    if (orderTypeCode === ORDERTYPECODES.Contacts.code) {
      for (const lineItem of order.LineItems) {
        if (!lineItem.ProductVariantId) {
          cartValidatorResponse.isValid = false;
          cartValidatorResponse.message =
            "Brand/ Rx combination cannot be sold due to availability";
          return cartValidatorResponse; // Cart is invalid
        }
      }
    }
  }

  const disableCheckoutIfNotRxOverrideForAnyOrder = cartData?.CartOrders.some(
    (product) => {
      return (
        product.OrderTypeCode === ORDERTYPECODES.Spectacle.code &&
        (product?.Prescription?.LeftAdd || product?.Prescription?.RightAdd) &&
        product?.LineItems.some((item) => item.ItemNumber === "SV") &&
        !product?.RXOverrideTypeId
      );
    }
  );
  if (disableCheckoutIfNotRxOverrideForAnyOrder) {
    cartValidatorResponse.isValid = false;
    cartValidatorResponse.message =
      "Please select RxOverride for the product with Add Power";
    return cartValidatorResponse;
  }

  return cartValidatorResponse;
};

export const cartOrderInStockCheck = (cartOrders: CartOrder) => {
  const isFrameWarrantyOrder =
    cartOrders?.OrderTypeCode === "WR" &&
    cartOrders?.LineItems.some(
      (item) => item.ProductTypeCode === "LP" && item.ItemNumber === "FW"
    );

  const isLensWarrantyOrder =
    cartOrders?.OrderTypeCode === "WR" &&
    cartOrders?.LineItems.some(
      (item) => item.ProductTypeCode === "LP" && item.ItemNumber === "LW"
    );

  let status;

  if (cartOrders?.OrderTypeCode === orderTypeCode.SPECTACLE.code) {
    // TODO :  Will remove later after QA pass the test cases
    // const isAnyLineItemOfProductFR = cartOrders.LineItems.filter(
    //   (lineItem) => lineItem.ProductTypeCode === "FR"
    // )[0];
    // if (!isAnyLineItemOfProductFR) {
    //   // POF Order ALways in stock
    //   status = ORDER_STATUS.IN_STOCK;
    // } else {
    //   if (isAnyLineItemOfProductFR.InStock) {
    //     status = ORDER_STATUS.IN_STOCK;
    //   } else {
    //     status = ORDER_STATUS.OUT_OF_STOCK;
    //   }
    // }
    status = cartOrders?.JobTypeMessageForStore;
  } else if (cartOrders?.OrderTypeCode === orderTypeCode.CONTACT.code) {
    status = ORDER_STATUS.IN_STOCK;
  } else if (cartOrders?.OrderTypeCode === orderTypeCode.OTC.code) {
    if (
      cartOrders?.LineItems[0]?.IsDirectSupplyFromVendor ||
      cartOrders?.LineItems[0]?.InStock
    ) {
      status = ORDER_STATUS.IN_STOCK;
    }
  } else if (isFrameWarrantyOrder) {
    status = ORDER_STATUS.INCLUDED_FOR_WARRANTY_ITEM;
  } else if (
    cartOrders?.OrderTypeCode === orderTypeCode.EXAM.code ||
    cartOrders?.OrderTypeCode === "LC" ||
    isLensWarrantyOrder
  ) {
    status = null;
  } else {
    status = ORDER_STATUS.OUT_OF_STOCK;
  }

  return status;
};

export const calculatePriceIfBundleHasColor = (
  BundleItemDetails: any[] | null | undefined,
  color: BundleItemColorsProps
) => {
  const priceObject = {
    DefaultListPrice: color?.ListPrice ?? 0,
    DefaultPrice: color?.Price ?? 0,
  };
  if (!BundleItemDetails) return priceObject;
  BundleItemDetails.forEach((item) => {
    if (item.IsBundleAddon === false) {
      priceObject.DefaultListPrice += item.ListPrice;
      priceObject.DefaultPrice += item.Price;
    }
  });
  return priceObject;
};

export const calculatePriceIfBundleHasLevel = (
  BundleItemDetails: any[] | null | undefined,
  level: BundleLevelColorsProps
) => {
  const priceObject = {
    DefaultListPrice: level?.ListPrice ?? 0,
    DefaultPrice: level?.Price ?? 0,
  };
  if (!BundleItemDetails) return priceObject;
  BundleItemDetails.forEach((item) => {
    if (item.IsBundleAddon === false) {
      priceObject.DefaultListPrice += item.ListPrice;
      priceObject.DefaultPrice += item.Price;
    }
  });
  return priceObject;
};

export function getSPOrderFRLineItem(order: CartOrder) {
  const spOrder = order.OrderTypeCode === "SP" ? order : null;
  if (spOrder) {
    const frLineItem = spOrder.LineItems.find(
      (item) => item.ProductTypeCode === "FR"
    );
    return frLineItem ? frLineItem : null;
  }
  return null;
}

export const getLineItemProductNameForBreakdownOnCartAndCheckout = (
  product: CartOrder,
  Lineitem: LineItem
) => {
  const productName = Lineitem.ProductName;
  if (product.OrderTypeCode === "SP") {
    if (Lineitem?.Color && Lineitem?.ColorLevel) {
      return `${productName} - ${Lineitem?.ColorLevel}-${Lineitem?.Color}`;
    } else if (Lineitem?.Color) {
      return `${productName} - ${Lineitem?.Color}`;
    } else return productName;
  } else if (product.OrderTypeCode === "CL") {
    if (Lineitem?.Color) {
      return `${productName} - ${Lineitem?.Color}`;
    } else return productName;
  }
  return productName;
};

export const checkIfOTCOrderIsFrameOnly = (order: CartOrder) => {
  const OCOrder = order.OrderTypeCode === orderTypeCode.OTC.code ? order : null;
  if (OCOrder) {
    const frameOrder = OCOrder.LineItems.find(
      (item) => item.ProductTypeCode === productTypeCode?.FRAME
    );
    return frameOrder ? true : false;
  }
  return false;
};

export const groupedLineItemsForSPOrder = (lineItems: LineItem[]) => {
  const modifiedLineItems = [];
  let lensTypeItem: any = null;
  let lensSubItem: any = null;

  lineItems.forEach((item) => {
    if (item.ProductTypeCode === "Lens Type") {
      lensTypeItem = item;
    } else if (item.ProductTypeCode === "Lens Sub") {
      lensSubItem = item;
    } else {
      modifiedLineItems.push({
        DisplaySequence: item.DisplaySequence,
        ListPrice: item.ListPrice,
        ProductName: item.ProductName,
        IsIncluded: item.IsIncluded,
        Saving: item.Saving,
        TotalAfterSaving: item.TotalAfterSaving,
        Color: item.Color,
        ColorLevel: item.ColorLevel,
      });
    }
  });

  if (lensTypeItem && lensSubItem) {
    let mergedLensItem;
    if (lensTypeItem?.ItemNumber === "PR") {
      mergedLensItem = {
        DisplaySequence: lensTypeItem?.DisplaySequence,
        ListPrice: lensTypeItem.ListPrice + lensSubItem?.ListPrice,
        ProductName: `${lensSubItem?.ProductName} ${lensTypeItem.ProductName}`,
        IsIncluded: lensTypeItem.IsIncluded,
        Saving: lensTypeItem.Saving + lensSubItem?.Saving,
        TotalAfterSaving:
          lensTypeItem.TotalAfterSaving + lensSubItem?.TotalAfterSaving,
        Color: lensTypeItem.Color,
        ColorLevel: lensTypeItem.ColorLevel,
      };
    } else {
      mergedLensItem = {
        DisplaySequence: lensTypeItem?.DisplaySequence,
        ListPrice: lensTypeItem.ListPrice + lensSubItem?.ListPrice,
        ProductName: `${lensTypeItem.ProductName} ${lensSubItem?.ProductName}`,
        IsIncluded: lensTypeItem.IsIncluded,
        Saving: lensTypeItem.Saving + lensSubItem?.Saving,
        TotalAfterSaving:
          lensTypeItem.TotalAfterSaving + lensSubItem?.TotalAfterSaving,
        Color: lensTypeItem.Color,
        ColorLevel: lensTypeItem.ColorLevel,
      };
    }
    modifiedLineItems.push(mergedLensItem);
  } else if (lensTypeItem || lensSubItem) {
    const item = lensTypeItem || lensSubItem;
    modifiedLineItems.push({
      DisplaySequence: item.DisplaySequence,
      ListPrice: item.ListPrice,
      ProductName: item.ProductName,
      IsIncluded: item.IsIncluded,
      Saving: item.Saving,
      TotalAfterSaving: item.TotalAfterSaving,
      Color: item.Color,
      ColorLevel: item.ColorLevel,
    });
  }

  modifiedLineItems.sort((a, b) => a.DisplaySequence - b.DisplaySequence);

  return modifiedLineItems;
};
