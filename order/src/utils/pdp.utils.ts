import {
  OtcProductDetailType,
  ProductDetailFrameDetailType,
  ProductDetailContactDetailType,
  SelectedLensType,
  ProductDetailType,
} from "@/types/ProductDetail.types";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
  BASE_CURVE_HELP_TEXT_CONFIG_CODE,
  BRAND_HELP_TEXT_CONFIG_CODE,
  DIAMETER_HELP_TEXT_CONFIG_CODE,
} from "@root/patient/src/constants/account.constants";
import { getPatientEyeGlassHeaders } from "@root/patient/src/utils/getRxHeaders";

import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { IUnbxd } from "@root/host/src/types/unbxd.type";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

export const frameProductDetails = (
  data: ProductDetailFrameDetailType | null
) => {
  return [
    {
      name: "Brand",
      data: data?.Brand,
    },
    {
      name: "Model",
      data: data?.Model,
    },
    {
      name: "Material",
      data: data?.Material,
    },
    {
      name: "Shape",
      data: data?.Shape,
    },
    {
      name: "Gender",
      data: data?.Gender,
    },
    {
      name: "Frame Type",
      data: data?.FrameType,
    },
  ];
};

export const eyeCareProductDetails = (data: OtcProductDetailType | null) => {
  return [
    {
      name: "Brand",
      data: data?.Brand,
    },
    {
      name: "Content",
      data: data?.BoxQty + "per bottle",
    },
    {
      name: "Model",
      data: data?.Model,
    },
    {
      name: "Manufacturer",
      data: data?.Manufacturer,
    },
  ];
};

export const frameDetails = (data: ProductDetailFrameDetailType | null) => {
  return [
    {
      name: "Lens Height",
      frameImageDesktop:
        BASE_IMAGE_URL +
        "transform/9d90e277-70cb-4b4e-9218-e635112efbe6/LH-Desktop-2x",
      frameImageMobile:
        BASE_IMAGE_URL +
        "transform/9734ec17-073e-4f89-aaa8-6730dc6faf67/LH-Mobile-2x",
      data: data?.LensHeight + " mm",
    },
    {
      name: "Lens Width",
      frameImageDesktop:
        BASE_IMAGE_URL +
        "transform/af00529a-9351-4816-89e5-efc5505f8941/LW-Desktop-2x",
      frameImageMobile:
        BASE_IMAGE_URL +
        "transform/475d26ea-1927-4f2f-8bd3-168f2ced925b/LW-Mobile-2x",
      data: data?.LensWidth + " mm",
    },
    {
      name: "Bridge Width",
      frameImageDesktop:
        BASE_IMAGE_URL +
        "transform/8af02132-d300-4c3b-941a-0ca02c88c6d0/BW-Desktop-2x",
      frameImageMobile:
        BASE_IMAGE_URL +
        "transform/40e7384d-219b-424b-afe1-2ff1f5253633/BW-Mobile-2x",
      data: data?.BridgeWidth + " mm",
    },
    {
      name: "Temple Length",
      frameImageDesktop:
        BASE_IMAGE_URL +
        "transform/42cc7f76-9163-4baf-b21b-1bad0dc11914/TW-Desktop-2x",
      frameImageMobile:
        BASE_IMAGE_URL +
        "transform/e8da23bf-8ae4-417d-bc28-e2f657d536ad/TW-Mobile-2x",
      data: data?.TempleLength + " mm",
    },
  ];
};

export const contactProductDetails = (
  data: ProductDetailContactDetailType | null
) => {
  return [
    {
      name: "Vision Type",
      data: data?.VisionType,
    },
    {
      name: "Days Supply",
      data: data?.DaysSupply,
    },
    {
      name: "Lens Type",
      data: data?.ContactType,
    },
    {
      name: "Manufacturer",
      data: data?.Manufacturer,
    },
    {
      name: "Brand",
      data: data?.Brand,
    },
    {
      name: "Water Content",
      data: data?.WaterContent,
    },
  ];
};

export const getRXDetailsSelectConfigForEyeglass = (result: any) => {
  // SPHERE
  const sphereMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === SPHERE_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const sphereMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === SPHERE_MAX_CONFIG_CODE
  )[0].ConfigValue;
  const sphereHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const sphereOptions = getPrescriptionOptionsArray(
    Number(sphereMin),
    Number(sphereMax),
    0.25,
    2
  );
  // CYLINDER
  const cylinderMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === CYLINDER_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const cylinderMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === CYLINDER_MAX_CONFIG_CODE
  )[0].ConfigValue;
  const cylinderHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const cylinderOptions = getPrescriptionOptionsArray(
    Number(cylinderMin),
    Number(cylinderMax),
    0.25,
    2
  );

  // ADD
  const addMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === ADD_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const addMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === ADD_MAX_CONFIG_CODE
  )[0]?.ConfigValue;
  const addHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const addOptions = getPrescriptionOptionsArray(
    Number(addMin),
    Number(addMax),
    0.25,
    2
  );

  // AXIS
  const axisMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === AXIS_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const axisMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === AXIS_MAX_CONFIG_CODE
  )[0].ConfigValue;
  const axisHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const axisOptions = getPrescriptionOptionsArray(
    Number(axisMin),
    Number(axisMax),
    1,
    0
  );

  // MONO PD
  const monoPdMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === MONO_PD_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const monoPdMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === MONO_PD_MAX_CONFIG_CODE
  )[0].ConfigValue;
  const monoPdHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === MONO_PD_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const monoPdOptions = getPrescriptionOptionsArray(
    Number(monoPdMin),
    Number(monoPdMax),
    0.5,
    2
  );

  // PRISM
  const prismMin = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === PRISM_MIN_CONFIG_CODE
  )[0].ConfigValue;
  const prismMax = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === PRISM_MAX_CONFIG_CODE
  )[0].ConfigValue;
  const prismHelpText = result?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === PRISM_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  const prismOptions = getPrescriptionOptionsArray(
    Number(prismMin),
    Number(prismMax),
    0.5,
    2
  );

  const headers = getPatientEyeGlassHeaders(
    sphereOptions,
    axisOptions,
    cylinderOptions,
    addOptions,
    monoPdOptions,
    prismOptions,
    sphereHelpText,
    cylinderHelpText,
    axisHelpText,
    addHelpText,
    monoPdHelpText,
    prismHelpText
  );

  return headers;
};

export const toSetRxHelpingTexts = (result: any) => {
  const rxData = {
    brandHelpText: "",
    baseCurveHelpText: "any",
    diameterHelpText: "",
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
  };

  rxData.brandHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.baseCurveHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.diameterHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.sphereHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.cylinderHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.addHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  rxData.axisHelpText = result?.RxHelpingTexts?.filter(
    (item: { ConfigCode: string; ConfigValue: string }) =>
      item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
  )[0].ConfigValue;
  return rxData;
};

export const getLeftEyeBrandId = (
  contactBoxSelection: any,
  productData: any
) => {
  let leftBrandId =
    contactBoxSelection.left > 0
      ? productData?.ContactLensDetail?.SubBrandId
      : null;
  return leftBrandId;
};

export const getRightEyeBrandId = (
  contactBoxSelection: any,
  productData: any
) => {
  let rightBrandId =
    contactBoxSelection.right > 0
      ? productData?.ContactLensDetail?.SubBrandId
      : null;
  return rightBrandId;
};

export const getLeftEyeModelNum = (
  contactBoxSelection: any,
  productData: any
) => {
  let leftItemNumber =
    contactBoxSelection.left > 0 ? productData?.ContactLensDetail?.Model : null;
  return leftItemNumber;
};

export const getRightEyeModelNum = (
  contactBoxSelection: any,
  productData: any
) => {
  let rightItemNumber =
    contactBoxSelection.right > 0
      ? productData?.ContactLensDetail?.Model
      : null;
  return rightItemNumber;
};

export const getLeftColorId = (
  contactBoxSelection: any,
  selectedContactColor: any
) => {
  let leftColorId =
    contactBoxSelection.left > 0 ? selectedContactColor?.ColorId : null;
  return leftColorId;
};

export const getRightColorId = (
  contactBoxSelection: any,
  selectedContactColor: any
) => {
  let rightColorId =
    contactBoxSelection.right > 0 ? selectedContactColor?.ColorId : null;
  return rightColorId;
};

export const getSelectedLens = () => {
  let left: SelectedLensType | null = null;
  let right: SelectedLensType | null = null;
  if (typeof window !== "undefined" && localStorage.getItem("selectedLens")) {
    const selectedLens = JSON.parse(
      localStorage.getItem("selectedLens") as string
    );
    left = selectedLens.filter(
      (item: SelectedLensType) => item.lensType === "left"
    )[0];
    right = selectedLens.filter(
      (item: SelectedLensType) => item.lensType === "right"
    )[0];
  }
  return { left, right };
};

export const getLeftMasterProductId = (
  contactBoxSelection: any,
  productData: any
) => {
  let leftMasterProductId =
    contactBoxSelection.left > 0
      ? productData?.ContactLensDetail?.MasterProductId
      : null;
  return leftMasterProductId;
};

export const getRightMasterProductId = (
  contactBoxSelection: any,
  productData: any
) => {
  let rightMasterProductId =
    contactBoxSelection.right > 0
      ? productData?.ContactLensDetail?.MasterProductId
      : null;
  return rightMasterProductId;
};

export const getEyeParams = (
  contactBoxSelection: any,
  productData: any,
  selectedContactColor: any,
  side: "left" | "right",
  lens: any
): { brandId: number; itemNumber: string; colorId: number } => {
  return {
    brandId:
      lens?.brandId ||
      (side === "left"
        ? getLeftEyeBrandId(contactBoxSelection, productData)
        : getRightEyeBrandId(contactBoxSelection, productData)),
    itemNumber:
      lens?.model ||
      (side === "left"
        ? getLeftEyeModelNum(contactBoxSelection, productData)
        : getRightEyeModelNum(contactBoxSelection, productData)),
    colorId:
      lens?.colorId ||
      (side === "left"
        ? getLeftColorId(contactBoxSelection, selectedContactColor)
        : getRightColorId(contactBoxSelection, selectedContactColor)),
  };
};

export const getEyeData = (
  contactBoxSelection: any,
  productData: any,
  selectedContactColor: any,
  side: "left" | "right",
  lens: any
): { masterProductId: number; colorId: number } => ({
  masterProductId:
    lens?.masterProductId ||
    (side === "left"
      ? getLeftMasterProductId(contactBoxSelection, productData)
      : getRightMasterProductId(contactBoxSelection, productData)),
  colorId:
    lens?.colorId ||
    (side === "left"
      ? getLeftColorId(contactBoxSelection, selectedContactColor)
      : getRightColorId(contactBoxSelection, selectedContactColor)),
});

/**
 * Track product view in Unbxd analytics.
 */
export const trackPDPProductView = (
  productData: ProductDetailType | null,
  userType: string | undefined
): void => {
  const authStatus = localStorage.getItem("auth_status");
  if (
    productData &&
    authStatus !== "loading" &&
    (authStatus === "unauthenticated" || userType === USER_TYPE.PATIENT)
  ) {
    const Unbxd: IUnbxd | null = getUnbxd();
    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("product_view", {
        pid: `${
          productData?.FrameDetail?.MasterProductId ||
          productData?.ContactLensDetail?.MasterProductId ||
          productData?.OtcDetail?.MasterProductId
        }`,
        variantId: `${
          productData?.FrameDetail?.VariantId ||
          productData?.ContactLensDetail?.VariantId ||
          productData?.OtcDetail?.VariantId
        }`,
      });
    } else {
      console.error("Unbxd SDK is not loaded!");
    }
  }
};
