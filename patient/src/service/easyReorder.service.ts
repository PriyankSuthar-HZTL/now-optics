import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import {
  EasyReorderAddressPayloadDTO,
  EasyReorderFreqPayloadDTO,
  EasyReorderRxPayloadDTO,
  reorderSubmitPayloadDTO,
} from "@/types/easyReorder.types";

export const getMyAccountEasyReorderTable = async (
  patientId: string,
  params: any,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_EASY_REORDER_MY_ACCOUNT.replace("{0}", patientId),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getEasyReorderDetailsCustomer = async (
  patientId: string,
  autoShipId: number
) =>
  await axios.get(
    PatientUrlConstants.GET_EASY_REORDER_DETAILS_BY_ID_CUSTOMER.replace(
      "{0}",
      autoShipId.toString()
    ).replace("{1}", patientId),
    HeaderConfig()
  );

export const getEasyReorderDetailsAssociate = async (autoShipId: number) =>
  await axios.get(
    PatientUrlConstants.GET_EASY_REORDER_DETAILS_BY_ID_ASSOCIATE.replace(
      "{0}",
      autoShipId.toString()
    ),
    HeaderConfig()
  );
export const getReorderAndSaveTableForStoreUser = async (
  patientId: string,
  params: any,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_EASY_REORDER_ASSOCIATE.replace("{0}", patientId),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getAutoShipFrequencies = (masterProductId: string) =>
  axios.get(
    PatientUrlConstants.GET_AUTOSHIP_FREQUENCIES +
      "?masterProductIds=" +
      masterProductId,
    HeaderConfig()
  );

export const getPaymentToken = (userType?: string) => {
  return axios.get(
    userType === USER_TYPE.PATIENT
      ? PatientUrlConstants.GET_CUSTOMER_EASY_REORDER_PAYMENT_TOKEN
      : PatientUrlConstants.GET_EASY_REORDER_PAYMENT_TOKEN,
    HeaderConfig()
  );
};

export const canelEasyReorderSubscriptionForAssociate = (data: any) => {
  return axios.post(
    PatientUrlConstants.CANCEL_EASY_REORDER_SUBSCRIPTION_ASSOCIATE,
    data,
    HeaderConfig()
  );
};

export const canelEasyReorderSubscriptionForPatient = (
  data: any,
  captcha?: string | null
) => {
  return axios.post(
    PatientUrlConstants.CANCEL_EASY_REORDER_SUBSCRIPTION_CUSTOMER,
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );
};

export const updateEasyReorderRxCustomer = (
  payload: EasyReorderRxPayloadDTO,
  token: string
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_RX_CUSTOMER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: token,
      },
    }
  );
};
export const updateEasyReorderRxAssociate = (
  payload: EasyReorderRxPayloadDTO
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_RX_ASSOCIATE,
    payload,
    HeaderConfig()
  );
};

export const updateEasyReorderFreqCustomer = (
  payload: EasyReorderFreqPayloadDTO,
  token: string
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_FREQUENCY_CUSTOMER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: token,
      },
    }
  );
};
export const updateEasyReorderFreqAssociate = (
  payload: EasyReorderFreqPayloadDTO
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_FREQUENCY_ASSOCIATE,
    payload,
    HeaderConfig()
  );
};

export const updateEasyReorderAddressCustomer = (
  payload: any,
  token: string
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SHIPPING_ADDRESS_CUSTOMER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: token,
      },
    }
  );
};

export const updateEasyReorderAddressAssociate = (
  payload: EasyReorderAddressPayloadDTO
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SHIPPING_ADDRESS_ASSOCIATE,
    payload,
    HeaderConfig()
  );
};

export const updateEasyReorderSubscriptionQuantityForAssociate = (
  data: any
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SUBSCRIPTION_QUANTITY_ASSOCIATE,
    data,
    HeaderConfig()
  );
};

export const updateEasyReorderSubscriptionQuantityForPatient = (
  data: any,
  captcha?: string | null
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SUBSCRIPTION_QUANTITY_CUSTOMER,
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );
};

export const updateEasyReorderSubscriptionPackSizeForAssociate = (
  data: any
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SUBSCRIPTION_PACKSIZE_ASSOCIATE,
    data,
    HeaderConfig()
  );
};

export const updateEasyReorderSubscriptionPackSizeForPatient = (
  data: any,
  captcha?: string | null
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SUBSCRIPTION_PACKSIZE_CUSTOMER,
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );
};

export const updateEasyReorderSubscriptionPaymentMethodForPatient = (
  data: any,
  captcha?: string | null
) => {
  return axios.post(
    PatientUrlConstants.UPDATE_EASY_REORDER_SUBSCRIPTION_PAYMENT_METHOD_CUSTOMER,
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );
};

export const getEasyReorderOrderGroupDetails = (orderGroupId: string) => {
  return axios.get(
    PatientUrlConstants.GET_EASY_REORDER_ORDER_GROUP_DETAILS.replace("{orderGroupId}", orderGroupId),
    HeaderConfig()
  );
}

export const submitEasyReorder = (data: reorderSubmitPayloadDTO, captcha: string) => {
  return axios.post(
    PatientUrlConstants.EASY_REORDER_SUBMIT,
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
        patientId: data.patientId
      },
    }
  );
}

