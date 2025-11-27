import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import {
  AddPatientCreditPayloadType,
  AddTransferLoyaltyClubPayloadType,
} from "@/types/overview.types";
import { GetQueryParamsType } from "@/types/common.types";

export const getPatientOverview = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_OVERVIEW.replace("{0}", patientId),
    HeaderConfig()
  );

export const patientCommActivateAccount = async (
  patientId: string,
  storeId: number,
  data?: {}
) =>
  await axios.post(
    PatientUrlConstants.PATIENT_COMM_ACTIVATE_ACCOUNT.replace(
      "{0}",
      patientId
    ).replace("{1}", storeId.toString()),
    data,
    HeaderConfig()
  );

export const getLayaltyClubDeatils = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_LOYALTY_CLUB_DETAILS.replace("{0}", patientId),
    HeaderConfig()
  );

export const getPastRedeemedFrameDetails = async (
  patientId: string,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_PAST_REDEEMED_FRAME_DETAILS.replace(
      "{0}",
      patientId
    ),
    {
      params: { ...params },
      ...HeaderConfig(),
    }
  );

export const getPastRedeemedContactsDetails = async (
  patientId: string,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_PAST_REDEEMED_CONTACTS_DETAILS.replace(
      "{0}",
      patientId
    ),
    {
      params: { ...params },
      ...HeaderConfig(),
    }
  );

export const getPatientAlerts = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_ALERTS.replace("{0}", patientId),
    HeaderConfig()
  );

export const getFavoritesCartItems = async (
  patientId: string,
  storeId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_FAVORITES_CART_ITEMS.replace(
      "{0}",
      patientId
    ).replace("{1}", storeId),
    HeaderConfig()
  );

export const getProductRecommendations = async (
  patientId: string,
  storeId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_PRODUCT_RECOMMENDATIONS.replace(
      "{0}",
      patientId
    ).replace("{1}", storeId),
    HeaderConfig()
  );

export const getPatientCredits = async (
  patientId: string,
  params: TableQueryParamsDTO,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_CREDIT_GRID.replace("{0}", patientId),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const addPatientCreditInOverview = async (
  data: AddPatientCreditPayloadType
) =>
  await axios.post(
    PatientUrlConstants.ADD_PATIENT_CREDIT,
    data,
    HeaderConfig()
  );

export const getPatientOrders = async (patientId: string, orderId: string) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_ORDERS.replace("{0}", patientId).replace(
      "{1}",
      orderId
    ),
    HeaderConfig()
  );

export const addTransferLoyaltyClub = async (
  data: AddTransferLoyaltyClubPayloadType
) =>
  await axios.post(
    PatientUrlConstants.ADD_TRANSFER_LOYALTY_CLUB,
    data,
    HeaderConfig()
  );

export const addToFavorites = async (
  patientId: string,
  productId: string,
  storeId: string,
  payload?: {}
) =>
  await axios.post(
    PatientUrlConstants.ADD_TO_FAVORITES.replace("{0}", patientId)
      .replace("{1}", productId)
      .replace("{2}", storeId),
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        ...{ patientId: patientId },
      },
    }
  );

export const getPatientOverviewFrameClubDetails = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_OVERVIEW_FRAMECLUB_DETAILS.replace(
      "{0}",
      patientId
    ),
    HeaderConfig()
  );

export const unlockPatientAccount = async (patientId: string) =>
  await axios.post(
    PatientUrlConstants.UNLOCK_PATIENT_ACCOUNT.replace("{0}", patientId),
    {},
    HeaderConfig()
  );
