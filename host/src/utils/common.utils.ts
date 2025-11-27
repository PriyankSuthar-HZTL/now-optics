import { selectPatientDataTypes } from "../types/selectPatientAssociateModal.types";
import {
  CheckGuidedSalesEnableForState,
  GetCurrentLocation,
  GetDefaultStoreId,
  GetStateDataFromLatLng,
} from "../service/common.service";
import {
  StoreAddressType,
  StoreDetailsDTO,
} from "@root/host/src/types/SideBar.types";
import { NextRouter } from "next/router";
import {
  AppEvents,
  APPOINTMENT_SELECT_STORE_ACTION,
  GOOGLE_MAP_RESPONSE_COUNTRY_KEY,
  GOOGLE_MAP_RESPONSE_STATE_KEY,
  GOOGLE_MAP_US_CODE,
  INPUT_MASK,
  MASKED_DATE,
  RESTRICTED_AREA_LOCATION,
  USA_COUNTRY_CODE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  ProductDetailType,
  ProductDetailVariantType,
  VariantDTO,
} from "@root/host/src/types/order-common.types";
import {
  addToCartInitialPayload,
  orderTypeCode,
  productTypeCode,
} from "@root/host/src/constants/order-common.constant";
import { SendEventJourney } from "@root/host/src/service/common.service";
import { EventJourneyPayload } from "@root/host/src/types/Header.types";
import { IMask } from "react-imask";

type DownloadFileDTO = {
  FileContents: string;
  ContentType: string;
  FileDownloadName: string;
};

export const nameFieldValidator = (name: string) => {
  let validatedName = name
    .trim()
    .split(/[\s,\t,\n]+/)
    .join(" ");
  return validatedName;
};

export const clearLocalStorage = async () => {
  const language = localStorage.getItem("language") || "en";
  const defaultStoreId = localStorage.getItem("defaultStoreId");
  const defaultStoreNumber = localStorage.getItem("defaultStoreNumber");
  const location = localStorage.getItem("location");
  localStorage.clear();
  localStorage.setItem("language", language);
  localStorage.setItem("defaultStoreId", defaultStoreId || "");
  localStorage.setItem("defaultStoreNumber", defaultStoreNumber || "");
  localStorage.setItem("redirectTab", `${Math.random()}`);
  localStorage.setItem("location", location || "");
};

export const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const stringToSlug = (title: string) => {
  title = title.replace(/^\s+|\s+$/g, ""); // trim
  title = title.toLowerCase();
  // remove accents, swap ñ for n, etc
  const from = "àáäâèéëêìíïîòóöôùúüûñç·/_,:;";
  const to = "aaaaeeeeiiiioooouuuunc------";
  let i = 0;
  const l = from.length;
  for (i = 0; i < l; i++) {
    title = title.replace(new RegExp(from.charAt(i), "g"), to.charAt(i));
  }

  title = title
    .replace(/[^a-z0-9 -]/g, "") // remove invalid chars
    .replace(/\s+/g, "-") // collapse whitespace and replace by -
    .replace(/-+/g, "-"); // collapse dashes

  return title;
};

export const generateProductLink = (
  modelnumber: string,
  title: string,
  sku?: string | null,
  productgroup?: string | null
) => {
  if (modelnumber && title) {
    const modalTag: string =
      modelnumber !== undefined ? `${stringToSlug(modelnumber)}` : "";
    const nameTag: string =
      title !== undefined ? `-${stringToSlug(title)}` : "";
    if (sku) {
      if (productgroup === "CL") {
        const skuTag = sku.toLowerCase();
        return `${skuTag}-${modalTag}`;
      }
      return `${sku}-${modalTag}${nameTag}`;
    }
    return `${modalTag}${nameTag}`;
  }

  return "";
};

export const setSelectedPatientToLocalStorage = (
  patient: selectPatientDataTypes | {},
  valuesToModify?: Record<string, any>
) => {
  const updatedPatient = { ...patient, ...valuesToModify };

  localStorage.setItem(
    "CurrentSelectedPatient",
    JSON.stringify(updatedPatient)
  );
};

/**
 *  update store card id for guest and
 *  used in subsequent order
 * @param storeCartId
 */
export const setGuestToLocalStorage = (storeCartId: string) => {
  localStorage.setItem("guestCartId", storeCartId);
};

export const getGuestToLocalStorage = () => {
  return localStorage.getItem("guestCartId");
};

export const getSelectedPatientFromLocalStorage = () => {
  let patient = localStorage.getItem("CurrentSelectedPatient");
  return patient ? JSON.parse(patient) : {};
};

export const deleteSelectedPatientFromLocalStorage = () => {
  localStorage.removeItem("CurrentSelectedPatient");
};

export const isMobileDevice = () => {
  let isMobileDevice = false;

  if (
    navigator.userAgent.match(/Android/i) ||
    navigator.userAgent.match(/webOS/i) ||
    navigator.userAgent.match(/iPhone/i) ||
    navigator.userAgent.match(/iPad/i) ||
    navigator.userAgent.match(/iPod/i) ||
    navigator.userAgent.match(/BlackBerry/i) ||
    navigator.userAgent.match(/Windows Phone/i)
  ) {
    isMobileDevice = true;
  } else {
    isMobileDevice = false;
  }
  return isMobileDevice;
};

/**
 * Removes the format of a phone number
 *
 * @param phoneNumber Phone number to be unformatted.
 * @returns unformatted value
 *
 * @example
 * const phoneNumber: string = "(123) 123-4567"
 * const unformattedPhoneNumber: string = unformatPhoneNumber(phoneNumber)
 * console.log(unformattedPhoneNumber) // "1231234567"
 */
export const unformatPhoneNumber = (phoneNumber: string): string =>
  phoneNumber.replace(/[^0-9]/g, "");

/**
 *  book eye exam by changing store
 * @param selectedStore
 */
export const bookEyeExamHandler = (
  router: NextRouter | null,
  selectedStore: StoreDetailsDTO | StoreAddressType
) => {
  localStorage.setItem("selectedStore", JSON.stringify(selectedStore));
  window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
  if (router) {
    router.push("/book-eye-exam");
  }
};
export const handleBookAppointment = (
  router: NextRouter | null,
  id: string
) => {
  if (router) {
    {
      router.push(
        {
          pathname: `/appointments}`,
          query: {
            actionType: APPOINTMENT_SELECT_STORE_ACTION.CREATE,
            storeIdToLoad: id,
          },
        },
        `/appointments/`
      );
    }
  }
};

export function formatDate(inputDateString: string): string {
  return new Date(inputDateString).toLocaleDateString("en-US");
}

export const getProductImage = (product: VariantDTO) => {
  if (product === undefined || product === null) {
    return null;
  }
  const { images } = product;
  let parsedImages = [];
  if (images !== undefined && images !== null) {
    parsedImages = JSON.parse(images);
  }
  if (parsedImages.length > 0) {
    return parsedImages[0];
  }
  return null;
};

export const getContactLensImage = (product: any) => {
  if (product === undefined || product === null) {
    return null;
  }
  try {
    const { mimages } = product;
    let parsedImages = [];
    if (mimages !== undefined && mimages !== null) {
      parsedImages = JSON.parse(mimages);
    }
    if (parsedImages.length > 0) {
      return parsedImages[0];
    }
    return null;
  } catch (err) {
    return null;
  }
};

export function formatToTwoDecimalPlaces(number: number) {
  if (typeof number === "number") {
    return number.toFixed(2);
  } else {
    return null;
  }
}

export const isDefaultImage = (productImage: string) => {
  return productImage === "mountain_medium_icon";
};

export const getVariantColor = (variants: VariantDTO[]) => {
  let color: string[] = [];
  for (let variant of variants) {
    if (variant && variant.vColor && variant.vColor.length > 0) {
      color = [...color, ...variant.vColor];
    }
  }
  return color;
};

export const DownloadFile = (data: DownloadFileDTO) => {
  const textContent = Buffer.from(data.FileContents, "base64").toString(
    "utf-8"
  );
  const blob = new Blob([textContent], { type: data.ContentType });
  const link = window.URL.createObjectURL(blob);
  const docFile = document.createElement("a");
  docFile.style.display = "none";
  document.body.appendChild(docFile);
  docFile.href = link;
  docFile.download = data.FileDownloadName;
  docFile.click();
};

/**
 *  format "001,002,003" to
 *  "001, 002, 003"
 * @param data
 */
export function formattedCommaSeparatedString(data: string): string {
  return data.split(",").join(", ");
}

export function autoLogoutHandler() {
  const user = localStorage.getItem("user");
  const userType = user ? JSON.parse(user)?.userType : null;

  if (userType === USER_TYPE.ASSOCIATE || userType === USER_TYPE.PATIENT) {
    localStorage.removeItem("selectedStore");
    localStorage.removeItem("user");
  }

  localStorage.removeItem("isCDCUser");
  localStorage.removeItem("empUserName");
  localStorage.removeItem("userId");
  localStorage.removeItem("session");
  //TODO: will remove in future after code refctor
  localStorage.removeItem("isEmployee");
  localStorage.removeItem("empUserName");
}

export const formatPhoneNumber = (number: string, change: boolean) => {
  let phonenumber = "";
  if (change) {
    const cleanedInput = number.replace(/\D/g, "");
    let formattedValue = "";
    for (let i = 0; i < cleanedInput.length; i++) {
      if (i === 0) {
        formattedValue = `(${cleanedInput[i]}`;
      } else if (i === 3) {
        formattedValue += `) ${cleanedInput[i]}`;
      } else if (i === 6) {
        formattedValue += `-${cleanedInput[i]}`;
      } else {
        formattedValue += cleanedInput[i];
      }
    }
    return formattedValue;
  } else {
    if (!!number) {
      phonenumber = phonenumber + `(${number.slice(0, 3)}) `;
      phonenumber = phonenumber + number.slice(3, 6);
      phonenumber = phonenumber + `-${number.slice(6, 10)}`;
    }
    return phonenumber;
  }
};

export const getVooToolData = () => {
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
  return data;
};

export const getLineItemsArray = (MasterProductIds: number[] | undefined) => {
  if (MasterProductIds === undefined) return [];
  const productDetail = JSON.parse(
    localStorage.getItem("viewProductData") || "{}"
  );

  const lineItemsArray: {
    masterProductId: number;
    productVariantId: number | null;
    quantity: number;
  }[] =
    productDetail?.FrameDetail?.MasterProductId ||
      productDetail?.FrameDetail?.VariantId
      ? [
        {
          masterProductId: productDetail?.FrameDetail?.MasterProductId,
          productVariantId: productDetail?.FrameDetail?.VariantId,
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
  }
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
      prescriptionData?.PatientPaperCaptureId;
    data.Orders[0].Prescription.IsSpectacleRx = prescriptionData?.IsSpectacleRx;
    data.Orders[0].Prescription.ExpirationDate =
      prescriptionData?.ExpirationDate;
    data.Orders[0].Prescription.RightSphere =
      prescriptionData?.RightEyeEntity?.Sphere;
    data.Orders[0].Prescription.LeftSphere =
      prescriptionData?.LeftEyeEntity?.Sphere;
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

  //TODO: Update POF after adding POF flow to the frontend
  // data.Orders[0].POF.ManufacturerId = 1;
  // data.Orders[0].POF.ProductName =
  //   productData?.FrameDetail?.ProductName ||
  //   productData?.ContactLensDetail?.ProductName;
  // data.Orders[0].POF.EyeSize = productData?.FrameDetail?.EyeSize;
  // data.Orders[0].POF.Bridge = productData?.FrameDetail?.BridgeWidth;
  // data.Orders[0].POF.VerticalLensHeight = productData?.FrameDetail?.LensHeight;
  // data.Orders[0].POF.Temple = productData?.FrameDetail?.TempleLength;
  // data.Orders[0].POF.Color = selectedVarient?.ColorDescription;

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

  return data;
};

export const isMaskedDOB = (date: string) => {
  return date === MASKED_DATE;
};

export const getSmallScreenBreakpoint = () => {
  if (typeof window !== "undefined") {
    return parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--small"),
      10
    );
  }
  return 600; // Default small screen size
};

export const getStoreIdForDefaultStore = async () => {
  try {
    const response = await GetDefaultStoreId(getDefaultStoreNumberFromLocalStorage()?.toString());
    localStorage.setItem("defaultStoreId", response.data.Result.Id);
  } catch (error) {
    throw error;
  }
};
/**
 *  Need to add newly created Protected route
 *  for tab routing
 * @param urlPathName
 * @returns
 */

export const isProtectedPath = (urlPathName: string) => {
  return (
    urlPathName.startsWith("/managed-care") ||
    urlPathName.startsWith("/appointments") ||
    urlPathName.startsWith("/doctor-scheduler") ||
    urlPathName.startsWith("/intake") ||
    urlPathName.startsWith("/operations") ||
    urlPathName.startsWith("/patient") ||
    urlPathName.startsWith("/patient-communication") ||
    urlPathName.startsWith("/setup") ||
    urlPathName.startsWith("/job-tracking") ||
    urlPathName.startsWith("/pending-cart") ||
    urlPathName.startsWith("/self-checkin") ||
    urlPathName.startsWith("/orders/pending-web-orders") ||
    urlPathName.startsWith("/job-tracking") ||
    (urlPathName.startsWith("/my-account") && urlPathName !== `/my-account`)
  );
};

export function updateEventJourney(
  eventData: EventJourneyPayload,
  captchaToken: string
) {
  SendEventJourney(eventData, captchaToken)
    .then((resp) => { })
    .catch((err) => {
      console.log(err);
    });
}

export const checkGuidedSalesEnableForState = (stateCode: string) => {
  return new Promise((res, rej) => {
    CheckGuidedSalesEnableForState(stateCode)
      .then((resp) => {
        const data = resp.data;
        const result = data.Result;
        if (result?.isGuidedSalesAgentEnabled) {
          res(result?.isGuidedSalesAgentEnabled);
        } else {
          res(false);
        }
      })
      .catch((error) => {
        res(false);
      });
  });
};

//TODO: This is added temperoraly to enable guided sales for pilot users only
export const guidedSalesPilotOnlyCheck = (pilotOnly: any) => {
  if (pilotOnly === "true") {
    if (
      typeof window !== "undefined" &&
      window.location.hostname.includes("pilot")
    ) {
      return true;
    }
    return false;
  }
  return true;
};

//NOTE: This is added to check if the user is on the sunglasses or eyeglasses page,
// when ever any path is changed make sure to update this function
export const isSunglassesOrEyeGlasses = (router: NextRouter) => {
  const pathName = router?.pathname?.split("/");
  let mappedPathName = pathName[2];
  if (mappedPathName == "[slug]") {
    mappedPathName = router.query.slug as string;
  }
  switch (mappedPathName) {
    case "womens-eyeglasses":
    case "mens-eyeglasses":
    case "kids-eyeglasses":
    case "eyeglasses":
    case "womens-sunglasses":
    case "mens-sunglasses":
    case "sunglasses":
      return true;
    default:
      return false;
  }
};

//NOTE: This is added to check if the user is on the contact lense page,
// when ever any path is changed make sure to update this function
export const isContactLense = (router: NextRouter) => {
  const pathName = router?.pathname?.split("/");
  let mappedPathName = pathName[2];
  if (mappedPathName == "[slug]") {
    mappedPathName = router.query.slug as string;
  }
  switch (mappedPathName) {
    case "bi-weekly-contacts":
    case "contacts":
    case "daily-contacts":
    case "monthly-contacts":
      return true;
    default:
      return false;
  }
};

export const isOTC = (router: NextRouter) => {
  const pathName = router?.pathname?.split("/");
  let mappedPathName = pathName[2];
  if (mappedPathName == "[slug]") {
    mappedPathName = router.query.slug as string;
  }
  switch (mappedPathName) {
    case "all-eye-health-products":
    case "vision-supplements":
    case "eye-care-products":
    case "computer-blue-light-filtering-glasses":
      return true;
    default:
      return false;
  }
};

export const isAssociate = () => {
  const userData = JSON.parse(localStorage.getItem("user") as string);
  if (userData?.userType === USER_TYPE.ASSOCIATE) {
    return true;
  }
  return false;
};

/**
 * Represents a segment of parsed text, which can be either plain text or a link.
 */
export interface ParsedMarkupSegment {
  /**
   * It will be either `text` or the `{markup}` shared in the 2nd parameter.
   */
  type: string | "text";
  value: string;
}

/**
 * Parses a string containing text and any markup like, link markup (#a##...##a#)
 * into an array of objects representing text and markup segments.
 *
 * @param inputString The string to parse.
 * @param markup The markup to split.
 * @returns An array of ParsedSegment objects.
 */
export function parseStringWithMarkup(
  inputString: string,
  /**
   * It can be text which is wrapped in opening markup - `#{markup}##` or closing markup - `##{markup}#`.
   * Here `{markup}` can be replaced with any string.
   */
  markup: string
): ParsedMarkupSegment[] {
  const splitRegex = new RegExp(`(#${markup}##.*?##${markup}#)`, "g");
  const markupContentRegex = new RegExp(`^#${markup}##(.*?)##${markup}#$`);

  // Split the string using the regex. Filter out empty strings that can result from splitting.
  const segments = inputString
    .split(splitRegex)
    .filter((segment) => segment.length > 0);

  // Map the segments to the desired JSON structure
  const result: ParsedMarkupSegment[] = segments.map((segment) => {
    const linkMatch = segment.match(markupContentRegex);
    if (linkMatch && linkMatch[1] !== undefined) {
      // If the segment matches the link format, extract the content (group 1)
      return { type: markup, value: linkMatch[1] };
    } else {
      // Otherwise, it's plain text
      return { type: "text", value: segment };
    }
  });

  return result;
}

export const getPublicEnv = () => {
  return Object.keys(process.env)
    .filter((key) => key.startsWith("NEXT_PUBLIC"))
    .reduce((env, key) => {
      env[key] = process.env[key];
      return env;
    }, {} as Record<string, string | undefined>);
};

export const getLocationFromLocalStorage = () => {
  const locationString = localStorage.getItem("location");
  if (locationString) {
    return JSON.parse(locationString) as { longitude: any; latitude: any };
  }
  return null;
};

export const setLocationToLocalStorage = (data: { lat: any; lng: any }) => {
  localStorage.setItem(
    "location",
    JSON.stringify({
      latitude: data?.lat,
      longitude: data?.lng,
    })
  );
};

export const setStateToLocalStorage = (state: string) => {
  localStorage.setItem("stateCode", state);
}

export const getStateFromLocalStorage = () => {
  return localStorage.getItem("stateCode");
};

const isFirefoxOnMobile = () => {
  const ua = navigator.userAgent.toLowerCase();
  return ua.includes("firefox") && /android|iphone|ipad|ipod/.test(ua);
};

// Helper to get native location
const getNativeLocation = (): Promise<{ lat: number; lng: number }> =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation)
      return reject(new Error("Geolocation not supported"));

    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });

const getAPILocation = async () => {
  try {
    const resp = await GetCurrentLocation();
    const locationData = resp.data?.location;
    if (locationData?.lat && locationData?.lng) {
      return { lat: locationData.lat, lng: locationData.lng };
    }
  } catch {
    // fall through to return null
  }
  return { lat: null, lng: null };
};

// Google API call to retrieve the latitude and longitude for user
export const getLatLongForUser = async (): Promise<{
  lat: number | null;
  lng: number | null;
  denied?: boolean;
}> => {
  // If Firefox on mobile, skip native and go straight to API
  if (isFirefoxOnMobile()) {
    return await getAPILocation();
  }

  // Otherwise, try native geolocation
  try {
    // Try native geolocation first
    return await getNativeLocation();
  } catch (error: any) {
    if (error.code === 1) {
      return { lat: null, lng: null, denied: true };
    }

    //[ADO-6420] - Google API call has been removed under this ticket
    // If native fails, fallback to GetCurrentLocation API call
    // try {
    //   const resp = await GetCurrentLocation();
    //   const locationData = resp.data?.location;
    //   if (locationData?.lat && locationData?.lng) {
    //     return { lat: locationData.lat, lng: locationData.lng };
    //   }
    //   return { lat: null, lng: null };
    // } catch {
    //   return { lat: null, lng: null };
    // }
    return { lat: null, lng: null };
  }
};

// This function retrieves the user's location from local storage or calls the Google API to get the location.
export const getLocationFromGoogleAPI = async (callApi?: boolean) => {
  const location = getLocationFromLocalStorage();
  if (location?.latitude && location?.longitude && !callApi) {
    return {
      lat: location.latitude,
      lng: location.longitude,
    };
  } else {
    const user = localStorage.getItem("user");
    const userType = user ? JSON.parse(user)?.userType : null;
    if (userType !== USER_TYPE.ASSOCIATE) {
      const data = (await getLatLongForUser()) as {
        lat: any;
        lng: any;
        denied?: boolean;
      };
      setLocationToStorage(data);
      return {
        lat: data.lat,
        lng: data.lng,
        denied: data?.denied,
      };
    } else {
      const data = {
        lat: null,
        lng: null,
      };
      setLocationToStorage(data);
    }
  }
};

export const getLocationFromStorageOrNativeOrAPI = async () => {
  const location = getLocationFromLocalStorage();
  let data = {
    lat: location?.latitude ?? null,
    lng: location?.longitude ?? null,
  };

  if (data.lat && data.lng) {
    setLocationToStorage(data);
    return data;
  } else {
    try {
      // Try native geolocation first
      data = await getNativeLocation();
    } catch {
      try {
        // Then try API
        data = await getAPILocation();
      } catch {
        data = { lat: null, lng: null };
      }
    }
    setLocationToStorage(data);
    return data;
  }
};

// Google API Call to retrieve the state code for the user based on their latitude and longitude.
export const getStateCodeForUser = (
  lat: any,
  lng: any,
  fromRxRenwal?: boolean
) => {
  return new Promise((res, rej) => {
    GetStateDataFromLatLng(lat, lng)
      .then((response: any) => {
        const results = response.data.results;
        if (results && results.length > 0) {
          if (fromRxRenwal) {
            const stateObj = results.find((item: any) => {
              return item.types.includes(GOOGLE_MAP_RESPONSE_STATE_KEY);
            });
            const countryObj = results.find((item: any) =>
              item.types.includes(GOOGLE_MAP_RESPONSE_COUNTRY_KEY)
            );
            if (!stateObj || !countryObj) return;
            // Check if country is USA or not
            const isCountryUS = countryObj.address_components.find(
              (s: any) =>
                s.short_name === USA_COUNTRY_CODE ||
                s.short_name === GOOGLE_MAP_US_CODE
            );
            if (!isCountryUS) {
              // TODO
              // Add error message if user is not in USA
              return;
            }
            const stateCodeObj = stateObj?.address_components.find(
              (item: any) => {
                return item.types.includes(GOOGLE_MAP_RESPONSE_STATE_KEY);
              }
            );
            if (!stateCodeObj) return;
            res(stateCodeObj.short_name);
          } else {
            const addressComponents = results[0].address_components;
            const state = addressComponents.find((component: any) =>
              component.types.includes(RESTRICTED_AREA_LOCATION.AREA_TYPE)
            )?.short_name;
            res(state);
          }
        }
      })
      .catch((error) => {
        res(null);
      });
  });
};

// This function retrieves the state code for the user either from local storage or by calling the Google API.
export const getStateFromGoogleAPI = async (fromRxRenwal?: boolean) => {
  const location = await getLocationFromGoogleAPI();
  const stateCode = getStateFromLocalStorage();
  if (stateCode) {
    return stateCode;
  } else if (location?.lat && location?.lng) {
    const data = await getStateCodeForUser(
      location?.lat,
      location?.lng,
      fromRxRenwal
    );
    setStateToLocalStorage(data as string);
    return data;
  }
};

export function normalizeWhitespace(str: string): string {
  // Removes leading, trailing, and extra spaces
  return str?.replace(/\s+/g, ' ').trim();
}

export const setLocationToStorage = (data: {
  lat: any;
  lng: any;
  denied?: boolean;
}) => {
  setLocationToLocalStorage(data);
}

const maskPhoneNumber = IMask.createMask({
  mask: INPUT_MASK.MOBILE_NUMBER,
});
const getMaskedPhoneNumber = (phoneNumber: string) => {
  maskPhoneNumber.resolve(phoneNumber);
  return maskPhoneNumber.value;
};

export const getPrimaryPhoneNumber = (
  phoneNumbers: {
    PhoneNumber: string;
    Type: string;
  }[]
) => {
  const primaryPhoneNumber = phoneNumbers.find(
    (phoneNumber) => phoneNumber.Type === "Primary"
  );
  if (primaryPhoneNumber) {
    return getMaskedPhoneNumber(primaryPhoneNumber.PhoneNumber);
  } else return "";
};

export const getDefaultStoreIdFromLocalStorage = () => {
  const storeId = typeof window !== "undefined" && localStorage.getItem("defaultStoreId");
  return storeId ? parseInt(storeId) : 355;
}

export const getDefaultStoreNumberFromLocalStorage = () => {
  const storeNumber = typeof window !== "undefined" &&  localStorage.getItem("defaultStoreNumber");
  return storeNumber ? storeNumber : 9996;
}