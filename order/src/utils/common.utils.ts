import {
  StepperDataDTO,
  VooToolDataDTO,
} from "@root/order/src/types/lensSelection.types";
import {
  FacetsListProps,
  VariantDTO,
} from "@root/order/src/types/ProductSearch.types";
import {
  FormDTO,
  InsuranceDataDTO,
  listOfInsuranceDTO,
  selectedInsuranceDTO,
} from "@root/order/src/types/insurance.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import dayjs from "dayjs";
import { StepObjectDTO } from "@root/order/src/types/lensSelection.type";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import {
  BULLET_DESCRIPTION_SPECIAL_WORDS,
  BUNDLE_DESCRIPTION_SPECIAL_WORDS,
  BUNDLE_DESCRIPTION_TAG_MAPPING,
  BUNDLE_SUBGROUP_TEXT_MAPPING,
} from "@root/order/src/constants/lensSelection.constants";

export function formatToTwoDecimalPlaces(number: number | null) {
  if (typeof number === "number") {
    return number.toFixed(2);
  } else {
    return null;
  }
}

export const getCurrentStepData = (
  list: StepperDataDTO[],
  activeStep: number
) => {
  const obj = list.find((obj) => obj.StepNo === activeStep + 1);
  if (obj) return obj;
  return null;
};

export const getLineItemsArray = (MasterProductIds: number[] | undefined) => {
  if (MasterProductIds === undefined) return [];
  const productDetail = JSON.parse(
    localStorage.getItem("viewProductData") || "{}"
  );

  const frameDetail = productDetail?.FrameDetail
    ? productDetail.FrameDetail
    : productDetail;

  const lineItemsArray: {
    masterProductId: number;
    productVariantId: number | null;
    quantity: number;
  }[] =
    frameDetail?.MasterProductId && frameDetail?.VariantId
      ? [
          {
            masterProductId: frameDetail?.MasterProductId,
            productVariantId: frameDetail?.VariantId,
            quantity: 1,
          },
        ]
      : frameDetail?.ProductVariantId
      ? [
          {
            masterProductId: frameDetail?.MasterProductId,
            productVariantId: frameDetail?.ProductVariantId,
            quantity: 1,
          },
        ]
      : [];

  MasterProductIds.forEach((id) => {
    lineItemsArray.push({
      masterProductId: id,
      productVariantId: null,
      quantity: 1,
    });
  });

  return lineItemsArray;
};

//INFO: This function is used to return mock payload for AddToCart API
export const getCartPayload = (MasterProductIds: number[]) => {
  const payloadForCart: any = {};
  const patientData = JSON.parse(
    localStorage.getItem("CurrentSelectedPatient") || "{}"
  );
  const selectedStoreData = JSON.parse(
    localStorage.getItem("selectedStore") || "{}"
  );

  payloadForCart.PatientId = patientData.Id;
  payloadForCart.createdByStoreId = selectedStoreData.Id;
  payloadForCart.orderCategoryCode = "N";
  const lineItemsArray = getLineItemsArray(MasterProductIds);
  payloadForCart.orders = [
    {
      orderTypeCode: "SP",
      rxOverrideTypeId: null,
      prescription: {
        prescriptionId: 0,
        rightSphere: 0,
        leftSphere: 0,
        rightCylinder: 0,
        leftCylinder: 0,
        rightAxis: 0,
        leftAxis: 0,
        rightAdd: 0,
        leftAdd: 0,
        rightMonoPd: 0,
        leftMonoPd: 0,
        rightPin: 0,
        leftPin: 0,
        rightPup: 0,
        leftPup: 0,
      },
      pof: null,
      lineItems: lineItemsArray,
    },
  ];
  return payloadForCart;
};

export const getPrescriptionDataForCart = (payload: any) => {
  const prescriptionData: any = {};
  if (payload?.RightSphere && payload?.LeftSphere) return payload;

  prescriptionData.RightSphere = payload?.RightEyeEntity?.Sphere ?? null;
  prescriptionData.LeftSphere = payload?.LeftEyeEntity?.Sphere ?? null;
  prescriptionData.RightAdd = payload?.RightEyeEntity?.Add ?? null;
  prescriptionData.LeftAdd = payload?.LeftEyeEntity?.Add ?? null;
  prescriptionData.RightAxis = payload?.RightEyeEntity?.Axis ?? null;
  prescriptionData.LeftAxis = payload?.LeftEyeEntity?.Axis ?? null;
  prescriptionData.RightCylinder = payload?.RightEyeEntity?.Cylinder ?? null;
  prescriptionData.LeftCylinder = payload?.LeftEyeEntity?.Cylinder ?? null;
  prescriptionData.RightMonoPD = payload?.RightEyeEntity?.MonoPd ?? null;
  prescriptionData.LeftMonoPD = payload?.LeftEyeEntity?.MonoPd ?? null;
  return prescriptionData;
};

export function getVariantColor(variants: VariantDTO[]) {
  let color: string[] = [];
  for (let variant of variants) {
    if (variant && variant.vColor && variant.vColor.length > 0) {
      color = [...color, ...variant.vColor];
    }
  }
  return color;
}

export const formatNumber = (value: number = 0) => {
  if (value === null || value === undefined) return 0;
  return value?.toFixed(2);
};

export const getOptionForInsuranceApply = (
  insuranceObj: selectedInsuranceDTO | null,
  key: string
) => {
  if (insuranceObj && insuranceObj[key]) return insuranceObj[key];
  else return null;
};

export const getApplyInsuranceLabel = (label: string, isRequired: boolean) => {
  if (isRequired) return `${label}*`;
  return label;
};

export const getOnlyDateData = (date: string | dayjs.Dayjs | null) => {
  if (typeof date === "string") {
    return null;
  }
  return date;
};

export const getApplyInsurancePayload = (
  currentInsuranceData: InsuranceDataDTO | undefined,
  formData: FormDTO,
  insuranceData: listOfInsuranceDTO | null,
  isSelectInsurance?: boolean
) => {
  if (currentInsuranceData) {
    const { OrderCartProductInsuranceData } = currentInsuranceData;
    const onlyCopayAndId = OrderCartProductInsuranceData.map((item) => {
      return {
        orderCartProductId: item.OrderCartProductId,
        copay: isSelectInsurance ? null : item.Copay,
      };
    });
    const patientDetails = localStorage.getItem("CurrentSelectedPatient");

    return {
      cartId: patientDetails ? JSON.parse(patientDetails).storeCartId : "",
      orderCartId: currentInsuranceData.OrderCartId,
      insurancePlanId: insuranceData ? insuranceData.Id : null,
      insurancePlanDescription: insuranceData
        ? insuranceData.Description
        : null,
      patientInsurancePlanId: insuranceData?.PatientInsurancePlanId,
      totalCopay: isSelectInsurance ? 0 : currentInsuranceData.TotalCopay,
      referringPhysicianName: formData.physicianName.value,
      referringPhysicianNpi: formData.physicianNpi.value,
      leftEyeSurgeryDate: formData.leftEyeSurgeryDate.value,
      rightEyeSurgeryDate: formData.rightEyeSurgeryDate.value,
      orderCartProductInsuranceData: onlyCopayAndId,
    };
  }
  return {};
};

export const getErrorMessage = (err: any) => {
  const message = err.response
    ? err.response.data?.Error?.Message
    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
  return message;
};

export const getTotalCopay = (item: InsuranceDataDTO) => {
  let sum = 0;
  for (let product of item.OrderCartProductInsuranceData) {
    sum += product?.Copay ?? 0;
  }
  return sum;
};

export const getTotalProductRetailPrice = (item: InsuranceDataDTO) => {
  let sum = 0;
  for (let product of item.OrderCartProductInsuranceData) {
    sum += product.ProductRetailPrice;
  }
  return sum;
};

export const getTotalSavings = (item: InsuranceDataDTO) => {
  let sum = 0;
  for (let product of item.OrderCartProductInsuranceData) {
    sum += product.Savings;
  }
  return sum;
};

export const getTotalPatientResponsibility = (item: InsuranceDataDTO) => {
  let sum = 0;
  for (let product of item.OrderCartProductInsuranceData) {
    sum += product.PatientResponsibility;
  }
  return sum;
};

//Info: This function is used in insurance grid footer
export const getTotalPurchasePrice = (item: InsuranceDataDTO[]) => {
  let sum = 0;
  for (let product of item) {
    sum += product.TotalRetailPrice;
  }
  return formatNumber(sum);
};

export const getCopayForFooter = (item: InsuranceDataDTO[]) => {
  let sum = 0;
  for (let product of item) {
    sum += product?.TotalCopay ?? 0;
  }
  return formatNumber(sum);
};

export const getPatientResponsibilityForFooter = (item: InsuranceDataDTO[]) => {
  let sum = 0;
  for (let product of item) {
    sum += product.TotalPatientResponsibility;
  }
  return formatNumber(sum);
};

export const getSavingsForFooter = (item: InsuranceDataDTO[]) => {
  let sum = 0;
  for (let product of item) {
    sum += product.TotalSavings;
  }
  return formatNumber(sum);
};

export const labelForPatientResponsibility = (
  copay: number,
  retailPrice: number
) => {
  if (copay === 0) return retailPrice;

  return copay;
};

export const labelForSavings = (
  copay: number,
  savings: number,
  retailProductPrice: number
) => {
  if (copay === 0) return retailProductPrice;
  return savings < 0 ? 0 : savings;
};

export const isDisabledApplyInsurance = (
  insuranceDataGrid: InsuranceDataDTO[],
  selectedOrderCartId: string | number
) => {
  const insuranceData = insuranceDataGrid.find(
    (obj) => obj.OrderCartId === selectedOrderCartId
  );
  if (insuranceData) {
    return insuranceData.InsurancePlanId === null &&
      insuranceData.PatientInsurancePlanId === null
      ? false
      : true;
  }
  return true;
};

export const getApplyInsuranceValue = (
  insuranceDataGrid: InsuranceDataDTO[],
  selectedOrderCartId: string | number
) => {
  const insuranceData = insuranceDataGrid.find(
    (obj) => obj.OrderCartId === selectedOrderCartId
  );
  if (insuranceData) {
    return {
      physicianName: insuranceData.ReferringPhysicianName,
      physicianNpi: insuranceData.ReferringPhysicianNpi,
      LeftEyeSurgeryDate: insuranceData.LeftEyeSurgeryDate,
      RightEyeSurgeryDate: insuranceData.RightEyeSurgeryDate,
    };
  }
  return null;
};

export const colorSelectHelper = (
  bundleId: number,
  bundleItemId: number,
  color: string,
  selectedBundle: number,
  selectedBundleItem: number
) => {
  if (bundleId === selectedBundle && bundleItemId === selectedBundleItem) {
    return color;
  }
  return "";
};

export const getStepData = (
  step: string,
  stepOneData: any[],
  stepTwoData: any[],
  stepThreeData: any[]
) => {
  switch (step) {
    case "1":
      return stepOneData;
    case "2":
      return stepTwoData;
    case "3":
      return stepThreeData;
    default:
      return [];
  }
};

export const getBundleItem = (
  bundleId: number,
  bundleItemId: number,
  data: any[]
) => {
  const root = data.find((item) => item.BundleId === bundleId);
  const bundleItem = root?.BundleItems?.find(
    (item: { BundleItemId: number }) => item?.BundleItemId === bundleItemId
  );
  return bundleItem;
};

export const renderFreeIfPriceZero = (price: number) => {
  if (price === 0 || price === 0.0) return "FREE";
  return `$${formatToTwoDecimalPlaces(price)}`;
};

export const setValidateFalseToStorage = (keyName: string) => {
  sessionStorage.setItem(keyName, "false");
};

export const getSelectedBundleItemIds = (stepObject: any) => {
  const keys = Object.keys(stepObject);
  let bundleItemIds: number[] = [];
  keys.forEach((key: string) => {
    const stepData = stepObject[key];
    if (stepData.bundleItemId !== -1) {
      bundleItemIds.push(stepData.bundleItemId);
    }
  });
  return bundleItemIds;
};

export const recoverVooToolDataForEditOrder = (obj: VooToolDataDTO) => {
  const { leftOcHt, rightOcHt, leftPd, rightPd, leftSegHt, rightSegHt } = obj;
  leftOcHt && localStorage.setItem("left_oc_ht", leftOcHt);
  rightOcHt && localStorage.setItem("right_oc_ht", rightOcHt);
  leftPd && localStorage.setItem("left_pd", leftPd);
  rightPd && localStorage.setItem("right_pd", rightPd);
  leftSegHt && localStorage.setItem("left_eye_progressive", leftSegHt);
  rightSegHt && localStorage.setItem("right_eye_progressive", rightSegHt);
};

export const recoverSpOrderDataFromRemakeExchange = (
  obj: VooToolDataDTO,
  orderId: number,
  frameItem: any
) => {
  recoverVooToolDataForEditOrder(obj);
  localStorage.setItem(
    "editProductData",
    JSON.stringify({ orderId, cartId: null })
  );
  if (frameItem)
    localStorage.setItem("viewProductData", JSON.stringify(frameItem));
};

export const removeVariantIdAndNumberFromViewProductData = () => {
  const viewProductData = JSON.parse(
    localStorage.getItem("viewProductData") || "{}"
  );
  if (viewProductData) {
    delete viewProductData.ProductVariantId;
    delete viewProductData.VariantNumber;
    localStorage.setItem("viewProductData", JSON.stringify(viewProductData));
  }
};

export const isBooleanFacet = (data: FacetsListProps) => {
  return (
    data.type === "facet_fields" &&
    Array.isArray(data.values) &&
    (data.values[0] == "false" || data.values[0] == "true")
  );
};

//INFO: This function is used to get all the dynamic facet of type checkbox
export const getDynamicBooleanFacet = (facetsList: FacetsListProps[]) => {
  const lanels: string[] = [];
  facetsList.forEach((item) => {
    if (isBooleanFacet(item)) {
      lanels.push(item.filterField);
    }
  });
  return lanels;
};

export const isSingleVision = (
  stepObject: StepObjectDTO,
  stepOneData: any[]
) => {
  const { bundleId } = stepObject[1] || {};
  const data = stepOneData?.find((item: any) => item?.BundleId === bundleId);
  if (!data) return false;
  return data?.BundleName === "Single Vision";
};

export const isPof = () => {
  const data = JSON.parse(localStorage.getItem("pofFrameData") || "{}");
  const poffFrameVariantId = localStorage.getItem("POFFrameVariantId");

  if (
    Object.keys(data).length > 0 &&
    (poffFrameVariantId === null || poffFrameVariantId === undefined)
  ) {
    return true;
  }
  return false;
};

export const isPsf = () => {
  const psfFrameVariantId = localStorage.getItem("POFFrameVariantId");
  if (psfFrameVariantId != null && psfFrameVariantId != undefined) {
    return true;
  }
  return false;
};

export const clearPofData = () => {
  localStorage.removeItem("pofFrameData");
  localStorage.removeItem("POFFrameVariantId");
};

export const isAssociate = () => {
  const userData = JSON.parse(localStorage.getItem("user") as string);
  if (userData?.userType === USER_TYPE.ASSOCIATE) {
    return true;
  }
  return false;
};

export const isOnlyBullets = (inputString: string) => {
  const allowedWords = ["$BULLETS$", "$BULLETE$"];
  const disallowedWords = BUNDLE_DESCRIPTION_SPECIAL_WORDS.filter(
    (word) => !allowedWords.includes(word)
  );

  for (let word of disallowedWords) {
    if (inputString.includes(word)) {
      return false;
    }
  }

  return inputString.includes("$BULLETS$") && inputString.includes("$BULLETE$");
};

export const replaceBullets = (description: string) => {
  BULLET_DESCRIPTION_SPECIAL_WORDS.forEach((item: string) => {
    description = description.replaceAll(item, "");
  });
  return description;
};

export function replaceWithTags(text: string): string {
  const mapping = BUNDLE_DESCRIPTION_TAG_MAPPING;

  // Regular expression to match keys from the mapping object
  BUNDLE_DESCRIPTION_SPECIAL_WORDS.forEach((key) => {
    text = text.replaceAll(key, mapping[key]);
  });
  return text;
}

export function getBundleSubgroupName(text: string): string {
  if (
    BUNDLE_SUBGROUP_TEXT_MAPPING[
      text as keyof typeof BUNDLE_SUBGROUP_TEXT_MAPPING
    ]
  ) {
    return BUNDLE_SUBGROUP_TEXT_MAPPING[
      text as keyof typeof BUNDLE_SUBGROUP_TEXT_MAPPING
    ];
  } else return text;
}

export function parseRangeString(range: string): number[] | string {
  const regex = /^\[\s*(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)\s*\]$/i;

  const match = range.match(regex);

  if (!match) return range;

  const [, start, end] = match;
  return [parseFloat(start), parseFloat(end)];
}

export function getPriceRangeText(end: number) {
  if (end == 50) {
    return "Under $50";
  } else if (end == 100) {
    return "Under $100";
  } else if (end == 200) {
    return "$100 - $199";
  } else {
    return "$200+"
  }
}