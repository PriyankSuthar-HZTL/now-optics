import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { RX_URL_CONSTANTS } from "@/constants/rx.url.constants";
import { AddPrescriptionDTO } from "@root/patient/src/types/MyAccount.types";
import { CommonUrlConstants } from "@root/host/src/constants/common.url.constants";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { OrderUrlConstants } from "@/constants/order.url.constants";

export const saveAssociateRx = async (data: AddPrescriptionDTO) =>
  await axios.post(RX_URL_CONSTANTS.SAVE_RX_ASSOCIATE, data, HeaderConfig());

export const getAssociateRxById = async (rxId: number) =>
  await axios.get(
    RX_URL_CONSTANTS.GET_RX_BY_ID_ASSOCIATE.replace("{0}", rxId.toString()),
    HeaderConfig()
  );

export const updateAssociateRx = async (data: AddPrescriptionDTO) =>
  await axios.put(RX_URL_CONSTANTS.UPDATE_RX_ASSOCIATE, data, HeaderConfig());

export const savePatientRx = async (
  data: AddPrescriptionDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.post(RX_URL_CONSTANTS.SAVE_RX_PATIENT, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const getPatientRxById = async (rxId: number) =>
  await axios.get(
    RX_URL_CONSTANTS.GET_RX_BY_ID_PATIENT.replace("{0}", rxId.toString()),
    HeaderConfig()
  );

export const updatePatientRx = async (
  data: AddPrescriptionDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.put(RX_URL_CONSTANTS.UPDATE_RX_PATIENT, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const attachRxToCart = async (
  data: any,
  cartId: string,
  orderId: string,
  gRecaptchaToken?: string | null
) =>
  await axios.post(
    RX_URL_CONSTANTS.ATTACH_RX_TO_CART.replace("{0}", cartId).replace(
      "{1}",
      orderId
    ),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );

export const getVariantIdInCaseOfContactRx = async (
  payload: any,
  gRecaptchaToken: string
) => {
  return await axios.post(
    RX_URL_CONSTANTS.GET_VARIANT_ID_IN_CASE_OF_CONTACT_RX,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );
};

export const viewCustomerRxPaperCapture = async (rxId: number) =>
  await axios.get(
    RX_URL_CONSTANTS.VIEW_CUSTOMER_RX_PAPER_CAPTURE.replace(
      "{0}",
      rxId.toString()
    ),
    HeaderConfig()
  );

export const viewAssociateRxPaperCapture = async (
  rxId: number,
  patientId: string
) =>
  await axios.get(
    RX_URL_CONSTANTS.VIEW_ASSOCIATE_RX_PAPER_CAPTURE.replace(
      "{0}",
      patientId
    ).replace("{1}", rxId.toString()),
    HeaderConfig()
  );

export const getGuestRxPaperCaptue = async (id: string) =>
  await axios.get(
    RX_URL_CONSTANTS.GET_GUEST_RX_PAPER_CAPTURE.replace("{0}", id),
    HeaderConfig()
  );

export const updateCustomerRxData = async (
  data: AddPrescriptionDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.put(RX_URL_CONSTANTS.UPDATE_CUSTOMER_RX, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });
export const getRxOverRideTypeDropdownOptions = async () =>
  await axios.get(
    CommonUrlConstants.GET_MASTER_LOOKUP_BY_TYPE.replace(
      "{0}",
      "PrescriptionOverrideType"
    ),
    HeaderConfig()
  );

export const saveRxOverrideTypeOptionForOrder = async (
  data: {
    CartId: number;
    CartOrderId: string;
    RxOverrideTypeId: number;
  },
  userType: string,
  captchaToken: string
) => {
  const url = !userType
    ? OrderUrlConstants.GET_RX_OVERRIDE_TYPE_OPTION_GUEST
    : userType === USER_TYPE.PATIENT
    ? OrderUrlConstants.SAVE_RX_OVERRIDE_TYPE_OPTION_PATIENT
    : OrderUrlConstants.SAVE_RX_OVERRIDE_TYPE_OPTION_ASSOCIATE;
  const captcha = userType === USER_TYPE.ASSOCIATE ? null : captchaToken;
  const headers = { ...HeaderConfig().headers };
  if (captcha) {
    headers.recaptchaToken = captcha;
  }
  return await axios.post(url.replace("{0}", userType), data, { headers });
};

export const getCartRxListForGuest = async (
  guestCartId: string,
  isSpectacleRx: boolean,
  params: {
    pageNumber: number;
    pageSize: number;
  }
) =>
  await axios.get(
    OrderUrlConstants.GET_CART_RX_LIST_FOR_GUEST.replace(
      "{cartId}",
      guestCartId
    ).replace("{isSpectacleRx}", isSpectacleRx.toString()),
    {
      ...HeaderConfig(),
      params,
    }
  );
