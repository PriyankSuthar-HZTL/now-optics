import axios from "axios";
import { OrderUrlConstants } from "@root/order/src/constants/order.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import {
  AssociateSubmitOrderPayload,
  createPatientWhileCheckoutPayloadDTO,
  GetStorePricesPayloadType,
  SaveShippingModePayloadType,
  toggleTaxExemptionPayloadType,
} from "@root/order/src/types/Checkout.types";
import { GetQueryParamsType } from "@root/order/src/types/ProductDetail.types";
import {
  AddLensWarrantyPayloadType,
  RemovePromotionPayloadType,
  updateIsRecurringPayloadType,
} from "@root/order/src/types/Cart.types";

async function getData() {
  const data = await getDetails();
  return data?.authData || {};
}

export const getProductDetail = (
  id: string,
  storeNumber?: string,
  userType?: string,
  orderId?: string
) => {
  let url =
    userType === USER_TYPE.ASSOCIATE
      ? OrderUrlConstants.GET_PRODUCT_DETAIL_ASSOCIATE.replace("{0}", id)
      : OrderUrlConstants.GET_PRODUCT_DETAIL.replace("{0}", id);
  if (storeNumber) {
    url += `?storeNumber=${storeNumber}`;
  }
  if (orderId) {
    url += `&orderId=${orderId}`;
  }
  return axios.get(url, HeaderConfig());
};

export const getPaymentToken = (userType?: string) => {
  return axios.get(
    userType === USER_TYPE.PATIENT
      ? OrderUrlConstants.GET_PATIENT_ORDER_PAYMENT_TOKEN
      : OrderUrlConstants.GET_ORDER_PAYMENT_TOKEN,
    HeaderConfig()
  );
};

export const submitOrder = async (
  payload: any,
  storeNumber: string | number,
  gReCaptchaToken?: string | null
) => {
  const authData = await getData();
  return axios.post(
    authData.userType === USER_TYPE.PATIENT
      ? OrderUrlConstants.SUBMIT_PATIENT_ORDER
      : OrderUrlConstants.SUBMIT_ORDER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        ...(authData.PatientId ? { patientId: authData.PatientId } : {}),
        storeNumber: storeNumber,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const getLensSelectionData = (variantNumber: string) => {
  return axios.get(
    OrderUrlConstants.GET_LENS_SELECTION_URL.replace("{0}", variantNumber),
    HeaderConfig()
  );
};

export const getContactLensPrescription = (patientId: string, params: any) => {
  return axios.get(
    OrderUrlConstants.GET_CONTACT_LENS_PRESCRIPTION.replace("{0}", patientId),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
};

export const getContactLensPrescriptionDetails = (prescriptionId: string) => {
  return axios.get(
    OrderUrlConstants.GET_CONTACT_LENS_PRESCRIPTION_DETAILS.replace(
      "{0}",
      prescriptionId
    ),
    HeaderConfig()
  );
};

export const submitAssociateOrder = (payload: AssociateSubmitOrderPayload) => {
  return axios.post(
    OrderUrlConstants.SUBMIT_ORDER_ASSOCIATE,
    payload,
    HeaderConfig()
  );
};

export const getAllPrescriptions = async (
  patientId: string,
  isSpectacleRx: boolean,
  showValid: boolean,
  params: GetQueryParamsType,
  filters: string
) =>
  await axios.get(
    OrderUrlConstants.GET_PRESCRIPTIONS.replace("{0}", patientId)
      .replace("{1}", isSpectacleRx.toString())
      .replace("{2}", showValid.toString()),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getPrescriptionById = async (prescriptionId: number) =>
  await axios.get(
    OrderUrlConstants.GET_PRESCRIPTIONS_BY_ID.replace(
      "{0}",
      prescriptionId.toString()
    ),
    HeaderConfig()
  );

export const getPrescriptionByIdCustomer = async (prescriptionId: number) =>
  await axios.get(
    OrderUrlConstants.GET_PRESCRIPTIONS_BY_ID_CUSTOMER.replace(
      "{0}",
      prescriptionId.toString()
    ),
    HeaderConfig()
  );

export const getCurrentStoreStockQuantity = async (
  productVariantId: string,
  storeId: string
) =>
  await axios.get(
    OrderUrlConstants.GET_CURRENT_STORE_STOCK_QUANTITY.replace(
      "{0}",
      productVariantId
    ).replace("{1}", storeId),
    HeaderConfig()
  );

export const getSelectedStoreStockQuantity = async (
  productVariantId: string,
  storeId: string,
  params: GetQueryParamsType
) =>
  await axios.get(
    OrderUrlConstants.GET_ALL_STORE_STOCK_QUANTITY.replace(
      "{0}",
      productVariantId
    ).replace("{1}", storeId),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getProximityStoreStockQuantity = async (
  productVariantId: string,
  storeId: string,
  params: GetQueryParamsType
) =>
  await axios.get(
    OrderUrlConstants.GET_PROXIMITY_STORE_STOCK_QUANTITY.replace(
      "{0}",
      productVariantId
    ).replace("{1}", storeId),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getPatient = async (patientId: number) =>
  await axios.get(
    OrderUrlConstants.GET_PATIENT.replace("{0}", patientId.toString()),
    HeaderConfig()
  );

export const getMyAccountProfileData = async (patientId: number) =>
  await axios.get(
    OrderUrlConstants.GET_PATIENT_PROFILE.replace("{0}", patientId.toString()),
    HeaderConfig()
  );

export const getAddressByZipCode = async (zipCode: string) =>
  await axios.get(
    `${OrderUrlConstants.GET_ADDRESS_BY_ZIP}?postalCode=${zipCode}`,
    HeaderConfig()
  );

export const getPaymentTypeByStoreNumber = async (storeNumber: string) =>
  await axios.get(
    OrderUrlConstants.GET_PAYMENT_TYPE.replace("{0}", storeNumber),
    HeaderConfig()
  );

export const addToggleTaxExemption = async (
  data: toggleTaxExemptionPayloadType,
  gReCaptchaToken?: string | null
) =>
  await axios.post(OrderUrlConstants.TOGGLE_TAX_EXEMPTION, data, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });

export const getRxSelectConfig = async () =>
  await axios.get(OrderUrlConstants.GET_RX_OPTIONS, HeaderConfig());

export const addOverrideTerminalPaymentToCart = async (data: any) =>
  await axios.post(
    OrderUrlConstants.ADD_OVERRIDE_TERMINAL,
    data,
    HeaderConfig()
  );

export const removeOverrideTerminalPaymentToCart = async (
  cartId: string,
  overridePaymentId: string
) =>
  await axios.delete(
    OrderUrlConstants.DELETE_OVERRIDE_TERMINAL.replace("{0}", cartId).replace(
      "{1}",
      overridePaymentId
    ),
    HeaderConfig()
  );

export const getConfirmationReceiptForAssociate = async (
  orderGroupId: string
) =>
  await axios.get(
    OrderUrlConstants.CHECKOUT_CONFIRMATION_RECEIPT.replace(
      "{0}",
      orderGroupId
    ),
    HeaderConfig()
  );

export const getConfirmationReceiptForPatient = async (orderGroupId: string) =>
  await axios.get(
    OrderUrlConstants.CHECKOUT_CONFIRMATION_RECEIPT_PATIENT.replace(
      "{0}",
      orderGroupId
    ),
    HeaderConfig()
  );

export const getConfirmationReceiptForGuest = async (orderGroupId: string) =>
  await axios.get(
    OrderUrlConstants.CHECKOUT_CONFIRMATION_GUEST.replace("{0}", orderGroupId),
    HeaderConfig()
  );

export const getStorePrices = async (
  data: GetStorePricesPayloadType,
  captchaToken?: string | null
) =>
  await axios.post(OrderUrlConstants.GET_STORE_PRICES, data, {
    headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
  });

export const getStoreClosingStatus = async (storeId: string) =>
  await axios.get(
    OrderUrlConstants.GET_STORE_CLOSING_STATUS.replace("{0}", storeId),
    HeaderConfig()
  );

export const getPaymentStatus = async (cartId: string) =>
  await axios.get(
    OrderUrlConstants.GET_CART_PAYMENT_STATUS.replace("{0}", cartId),
    HeaderConfig()
  );

export const addPromotion = async (
  cartId: string,
  promotionCode: string,
  managerPayrollId?: string,
  patientId?: string,
  employeePayrollId?: string,
  managerDiscountPayrollId?: string,
  discountAmount?: string,
  gReCaptchaToken?: string | null
) => {
  const authData = await getData();
  return await axios.post(
    authData.userType === USER_TYPE.ASSOCIATE
      ? OrderUrlConstants.ADD_PROMOTION_ASSOCIATE
      : OrderUrlConstants.ADD_PROMOTION,
    {
      cartId: cartId,
      promotionCode: promotionCode,
      ManagerPayrollId: managerPayrollId,
      PatientId: patientId,
      EmployeePayrollId: employeePayrollId,
      ManagerDiscountPayrollId: managerDiscountPayrollId,
      DiscountAmount: discountAmount,
    },
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: gReCaptchaToken,
      },
    }
  );
};

export const getTerminalStatusByStoreId = async (storeId: string) =>
  await axios.get(
    OrderUrlConstants.GET_TERMINAL_STATUS_BY_STORE_ID.replace("{0}", storeId),
    HeaderConfig()
  );

export const saveShippingModeForAssociate = async (
  data: SaveShippingModePayloadType
) =>
  await axios.post(
    OrderUrlConstants.SAVE_SHIPPING_MODE_FOR_ASSOCIATE,
    data,
    HeaderConfig()
  );

export const saveShippingModeForPatient = async (
  data: SaveShippingModePayloadType,
  gReCaptchaToken?: string | null
) =>
  await axios.post(OrderUrlConstants.SAVE_SHIPPING_MODE_FOR_PATIENT, data, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });

export const saveShippingModeForGuest = async (
  data: SaveShippingModePayloadType,
  gReCaptchaToken?: string | null
) =>
  await axios.post(OrderUrlConstants.SAVE_SHIPPING_MODE_FOR_GUEST, data, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });

export const getAllApplicablePromotions = (
  cartId: string,
  inStorePromo: string,
  userType?: string
) => {
  let url =
    userType === USER_TYPE.ASSOCIATE
      ? OrderUrlConstants.GET_ALL_APPLICABLE_PROMOTIONS_ASSOCIATE.replace(
          "{0}",
          cartId
        ).replace("{1}", inStorePromo)
      : OrderUrlConstants.GET_ALL_APPLICABLE_PROMOTIONS.replace(
          "{0}",
          cartId
        ).replace("{1}", inStorePromo);
  return axios.get(url, HeaderConfig());
};

export const removePromotion = async (
  data: RemovePromotionPayloadType,
  captchaToken?: string
) =>
  await axios.post(OrderUrlConstants.REMOVE_PROMOTIONS, data, {
    headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
  });

export const toggleStockChoice = async (
  cartId: string,
  isStockChoice: boolean,
  orderId: string,
  lineItemId: string
) =>
  await axios.put(
    OrderUrlConstants.TOGGLE_STOCK_CHOICE.replace("{0}", cartId).replace(
      "{1}",
      isStockChoice.toString()
    ),
    {},
    {
      params: {
        orderId: orderId,
        lineItemId: lineItemId,
      },
      ...HeaderConfig(),
    }
  );

export const submitGuestOrder = async (
  payload: any,
  storeNumber: number | string,
  gReCaptchaToken?: string | null
) => {
  return axios.post(OrderUrlConstants.SUBMIT_GUEST_ORDER, payload, {
    headers: {
      ...HeaderConfig().headers,
      storeNumber: storeNumber,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};

export const updateIsRecurring = async (
  cartId: string,
  orderId: string,
  data: updateIsRecurringPayloadType,
  captchaToken?: string | null
) =>
  await axios.put(
    OrderUrlConstants.UPDATE_ISRECURRING_ORDER.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    data,
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );

export const getAppliedPromotionsOnCartForPatientAndGuest = async (
  cartId: string
) =>
  await axios.get(
    OrderUrlConstants.GET_APPLIED_PROMOTIONS_ON_CART_FOR_PATIENT.replace(
      "{0}",
      cartId
    ),
    HeaderConfig()
  );

export const applyCreditForCartData = async (
  cartId: string,
  isPatient: boolean,
  creditAmount: string,
  recaptchaToken?: string
) => {
  return await axios.post(
    OrderUrlConstants.ADD_CREDIT_FOR_CART,
    { cartId, IsPatientCredit: isPatient, CreditAmount: creditAmount },
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: recaptchaToken,
      },
    }
  );
};

export const removeCreditForCartData = async (
  cartId: string,
  isPatient: boolean,
  recaptchaToken?: string | null
) => {
  return await axios.delete(
    OrderUrlConstants.REMOVE_CREDIT.replace("{0}", cartId).replace(
      "{1}",
      `${isPatient}`
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: recaptchaToken,
      },
    }
  );
};

export const addLensWarranty = async (
  cartId: string,
  orderId: string,
  data: AddLensWarrantyPayloadType,
  reCaptchaToken?: string | null
) =>
  await axios.post(
    OrderUrlConstants.ADD_LENS_WARRANTY.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        RecaptchaToken: reCaptchaToken,
      },
    }
  );

export const getPriceForLWItem = (storeId: string, storeNumber: string) => {
  let url = OrderUrlConstants.GET_LOYALTY_CLUBS.replace("{0}", storeId);
  if (storeId === "0") {
    url += `?storeNumber=${storeNumber}`;
  }
  return axios.get(url, HeaderConfig());
};

export const getManagerDiscountConfig = () => {
  return axios.get(
    OrderUrlConstants.GET_MANAGER_DICOUNT_CONFIG,
    HeaderConfig()
  );
};

export const createPatientWhileCheckout = async (
  data: createPatientWhileCheckoutPayloadDTO,
  captchaToken: string
) => {
  return axios.post(OrderUrlConstants.CREATE_PATIENT_WHILE_CHECKOUT, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: captchaToken,
    },
    validateStatus: function (status) {
      return status <= 300;
    },
  });
};

export const getQRCodeUrlAgentView = (payload: AssociateSubmitOrderPayload) => {
  return axios.post(
    OrderUrlConstants.GET_QR_CODE_URL_AGENT_VIEW,
    payload,
    HeaderConfig()
  );
};

export const UpdatePatientDetails = async (
  payload: any,
  recaptchaToken?: string,
) =>
  axios.put(OrderUrlConstants.UPDATE_PATIENT_DETAILS, payload, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: recaptchaToken,
    },
  });
