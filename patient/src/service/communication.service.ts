import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { UpdateMarketPayload } from "@/types/communication.types";
import { GetQueryParamsType } from "@/types/common.types";

export const getPatientPreference = async (patientId: number) =>
  await axios.get(
    PatientUrlConstants.GET_PREFERENCE.replace("{0}", patientId.toString()),
    HeaderConfig()
  );

export const updateMarketMessage = async (
  patientId: number,
  payload: UpdateMarketPayload
) =>
  await axios.put(
    PatientUrlConstants.UPDATE_MARKET_MESSAGE.replace(
      "{0}",
      patientId.toString()
    ),
    payload,
    HeaderConfig()
  );

export const getMarketMessages = async (
  patientId: number,
  communicationPreferenceId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_MARKET_MESSAGES.replace(
      "{0}",
      patientId.toString()
    ).replace("{1}", communicationPreferenceId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getMarketingActivity = async (
  patientId: number,
  params: GetQueryParamsType
) =>
  axios.get(
    PatientUrlConstants.GET_ACTIVITY.replace("{0}", patientId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
