import { cartUrlConstants } from "@root/order/src/constants/cart.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import {
  BRAND,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import axios from "axios";
import { updateAutoShipFrequencyDTO } from "@/types/Cart.types";
import { getDefaultStoreNumberFromLocalStorage } from "@root/host/src/utils/common.utils";

export const getPatientCartDetails = (id: string, storeNumber: number) => {
  return axios.get(
    cartUrlConstants.GET_CUSTOMER_CART_DETAIL.replace("{0}", id),
    {
      headers: {
        ...HeaderConfig().headers,
        storeNumber: storeNumber,
        brandName: BRAND.SO,
      },
    }
  );
};

export const getPatientCartDetailsByAssociate = (
  cartId: string,
  storeNumber: number | null,
  isAgent?: boolean
) => {
  return axios.get(
    cartUrlConstants.GET_CUSTOMER_CART_DETAIL_BY_ASSOCIATE.replace(
      "{0}",
      cartId
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        storeNumber: storeNumber ? storeNumber : null,
        IsAgentView: isAgent,
      },
    }
  );
};

//TODO: Update payload type after getting full data
export const addToCartPatient = (
  payload: any = {},
  storeNumber: number,
  gReCaptchaToken?: string | null
) => {
  return axios.post(cartUrlConstants.ADD_TO_CART_PATIENT, payload, {
    headers: {
      ...HeaderConfig().headers,
      storeNumber: storeNumber,
      RecaptchaToken: gReCaptchaToken,
      brandName:  BRAND.SO,
    },
  });
};

export const deleteCartItemPatient = (
  cartId: string,
  orderId: string,
  reCaptchaToken?: string | null
) => {
  return axios.delete(
    cartUrlConstants.DELETE_CART_ITEM_PATIENT.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: reCaptchaToken,
      },
    }
  );
};
export const deleteCartItemAssociate = (cartId: string, orderId: string) => {
  return axios.delete(
    cartUrlConstants.DELETE_CART_ITEM_ASSOCIATE.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    HeaderConfig()
  );
};

export const getCartLoyaltyClubs = (storeId: string, cartId: string) =>
  axios.get(
    cartUrlConstants.GET_CART_lOYALTY_CLUB.replace("{0}", storeId).replace(
      "{1}",
      cartId
    ),
    HeaderConfig()
  );

export const getLoyaltyClubDetails = async (
  patientId: number,
  cartId: string | null = null
) =>
  await axios.get(
    cartUrlConstants.GET_LOYALTY_CLUB_DETAILS.replace(
      "{0}",
      patientId.toString()
    ),
    {
      params: {
        cartId,
      },
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );

export const redeemLoyaltyClub = async (
  cartId: number,
  loyaltyClubId: number | null = null,
  cartGuid: string | null = null
) => {
  const params =
    loyaltyClubId && loyaltyClubId > 0 ? { loyaltyClubId } : { cartGuid };

  return axios.post(
    cartUrlConstants.REDEEM_LOYALTY_CLUB.replace("{0}", cartId.toString()),
    {},
    {
      params: params,
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};

export const ContactAddQuantityAssociate = async (
  cartId: string,
  orderId: string,
  lineItemId: string,
  type: number
) => {
  return axios.post(
    cartUrlConstants.CONTACT_ADD_QUANTITY_ASSOCIATE.replace("{0}", cartId)
      .replace("{1}", orderId)
      .replace("{2}", lineItemId),
    { Quantity: type },
    HeaderConfig()
  );
};

export const ContactAddQuantityPatient = async (
  cartId: string,
  orderId: string,
  lineItemId: string,
  type: number,
  gReCaptchaToken?: string | null
) => {
  return axios.post(
    cartUrlConstants.CONTACT_ADD_QUANTITY_PATIENT.replace("{0}", cartId)
      .replace("{1}", orderId)
      .replace("{2}", lineItemId),
    { Quantity: type },
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

//CART For Guest

export const addToCartGuest = (
  payload: any = {},
  gReCaptchaToken?: string | null
) => {
  let storeNumber = getDefaultStoreNumberFromLocalStorage();
  const storeDetails = localStorage.getItem("selectedStore");
  if (storeDetails && JSON.parse(storeDetails)?.StoreNumber) {
    storeNumber = JSON.parse(storeDetails).StoreNumber;
  }

  return axios.post(cartUrlConstants.ADD_TO_CART_GUEST, payload, {
    headers: {
      ...HeaderConfig().headers,
      storeNumber,
      RecaptchaToken: gReCaptchaToken,
      brandName:  BRAND.SO,
    },
  });
};

export const getGuestCartDetails = (id: string) => {
  return axios.get(
    cartUrlConstants.GET_CUSTOMER_CART_DETAIL_BY_GUEST.replace("{0}", id),
    {
      headers: {
        ...HeaderConfig().headers,
        storeNumber: getDefaultStoreNumberFromLocalStorage(),
      },
    }
  );
};

export const deleteCartItemGuest = (
  cartId: string,
  orderId: string,
  captchaToken?: string | null
) => {
  return axios.delete(
    cartUrlConstants.DELETE_CART_ITEM_GUEST.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: captchaToken,
      },
    }
  );
};

export const ContactAddQuantityGuest = async (
  cartId: string,
  orderId: string,
  lineItemId: string,
  type: number,
  gReCaptchaToken?: string | null
) => {
  return axios.post(
    cartUrlConstants.CONTACT_ADD_QUANTITY_GUEST.replace("{0}", cartId)
      .replace("{1}", orderId)
      .replace("{2}", lineItemId),
    { Quantity: type },
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const DuplicateCartOrder = async (
  cartId: string,
  orderId: string,
  gReCaptchaToken?: string | null
) => {
  return axios.post(
    cartUrlConstants.DUPLICATE_CART_ORDER.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    {},
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const getStockCountPatientAndGuest = async (
  productVariantNumber: string,
  storeId?: string | null
) => {
  let url = cartUrlConstants.GET_STOCK_COUNT.replace(
    "{0}",
    productVariantNumber
  );
  if (storeId) {
    url = url + "?storeId=" + storeId;
  }

  return axios.get(url, HeaderConfig());
};

export const updatePOFCart = async (
  cartId: string,
  orderId: string,
  IsOnHold: boolean,
  gReCaptchaToken?: string | null
) => {
  return axios.post<{
    Error: {
      Description: string;
      Code: string;
      Message: string;
      ResolvingHelpText: string;
    } | null;
    Result: boolean;
    SuccessMessage: string;
  }>(
    cartUrlConstants.UPDATE_POF_CART.replace("{cartId}", cartId).replace(
      "{orderId}",
      orderId
    ),
    {
      IsOnHold,
    },
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const removeAppliedLoyaltyClubBenefit = (cartId: string) => {
  return axios.delete(
    cartUrlConstants.REMOVE_APPLIED_LOYALTY_CLUB.replace("{0}", cartId),
    HeaderConfig()
  );
};

export const validateCartBeforeCheckout = (cartId: string) => {
  return axios.get(
    cartUrlConstants.VALIDATE_CART_BEFORE_CHECKOUT.replace("{0}", cartId),
    HeaderConfig()
  );
};

export const getLoyaltyClubDetailsForPatient = async (patientId: number) =>
  await axios.get(
    cartUrlConstants.GET_MY_ACCOUNT_LOYALTY_CLUB_DETAILS_PATIENT.replace(
      "{0}",
      patientId.toString()
    ),
    HeaderConfig()
  );

export const redeemLoyaltyClubForPatient = async (
  cartId: number,
  loyaltyClubId: number,
  patientId: number,
  gReCaptchaToken?: string | null
) => {
  return axios.post(
    cartUrlConstants.REDEEM_LOYALTY_CLUB_FOR_PATIENT.replace(
      "{0}",
      cartId.toString()
    ).replace("{1}", loyaltyClubId.toString()),
    {},
    {
      headers: {
        ...HeaderConfig().headers,
        PatientId: patientId,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const removeAppliedLoyaltyClubBenefitForPatient = (
  cartId: string,
  patientId: number,
  capcthaToken?: string | null
) => {
  return axios.delete(
    cartUrlConstants.REMOVE_APPLIED_LOYALTY_CLUB_PATIENT.replace("{0}", cartId),
    {
      headers: {
        ...HeaderConfig().headers,
        PatientId: patientId,
        RecaptchaToken: capcthaToken,
      },
    }
  );
};

export const getLoyaltyClubCartPopUp = (
  patientId: string,
  cartId: string,
  userType: string
) => {
  let url =
    userType === USER_TYPE.ASSOCIATE
      ? cartUrlConstants.GET_LOYALTY_CLUB_CART_POPUP_USER.replace(
          "{0}",
          patientId
        ).replace("{1}", cartId)
      : cartUrlConstants.GET_LOYALTY_CLUB_CART_POPUP_PATIENT.replace(
          "{0}",
          patientId
        ).replace("{1}", cartId);
  return axios.get(url, HeaderConfig());
};

export const updateLoyaltyClubCartPopUp = (cartId: string) =>
  axios.put(
    cartUrlConstants.UPDATE_LOYALTY_CLUB_CART_POPUP_USER.replace("{0}", cartId),
    {},
    {
      ...HeaderConfig(),
    }
  );

export const updateLoyaltyClubCartPopUpForPatient = (
  cartId: string,
  captchaToken?: string | null
) =>
  axios.put(
    cartUrlConstants.UPDATE_LOYALTY_CLUB_CART_POPUP_PATIENT.replace(
      "{0}",
      cartId
    ),
    {},
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );

export const updateMeasurements = (
  cartId: string,
  orderId: string,
  measurements: any
) => {
  return axios.put(
    cartUrlConstants.UPDATE_MEASUREMENTS.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    measurements,
    HeaderConfig()
  );
};

export const get2ndPairCartPopUp = (userType?: string) => {
  let url =
    userType === USER_TYPE.PATIENT
      ? cartUrlConstants.GET_2ND_PAIR_CART_POPUP_PATIENT
      : cartUrlConstants.GET_2ND_PAIR_CART_POPUP_GUEST;
  return axios.get(url, HeaderConfig());
};

export const update2ndPairPopUpForCartPatientAndGuest = (
  cartId: string,
  userType: string,
  captchaToken?: string | null
) => {
  let url =
    userType === USER_TYPE.PATIENT
      ? cartUrlConstants.UPDATE_2ND_PAIR_CART_POPUP_PATIENT.replace(
          "{0}",
          cartId
        )
      : cartUrlConstants.UPDATE_2ND_PAIR_CART_POPUP_GUEST.replace(
          "{0}",
          cartId
        );
  return axios.put(
    url,
    {},
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );
};

export const getAutoShipFrequencies = (masterProductId: string) =>
  axios.get(
    cartUrlConstants.GET_AUTOSHIP_FREQUENCIES +
      "?masterProductIds=" +
      masterProductId,
    HeaderConfig()
  );

export const updateAutoShipFrequency = (
  userType: string,
  payload: updateAutoShipFrequencyDTO,
  capthcaToken?: string | null
) => {
  const headers = HeaderConfig().headers;
  if (capthcaToken) {
    headers["recaptchaToken"] = capthcaToken;
  }
  let url =
    userType === USER_TYPE.PATIENT
      ? cartUrlConstants.UPDATE_AUTOSHIP_FREQUENCY_PATIENT
      : userType === USER_TYPE.ASSOCIATE
      ? cartUrlConstants.UPDATE_AUTOSHIP_FREQUENCY_ASSOCIATE
      : cartUrlConstants.UPDATE_AUTOSHIP_FREQUENCY_GUEST;
  return axios.put(url, payload, { headers });
};
