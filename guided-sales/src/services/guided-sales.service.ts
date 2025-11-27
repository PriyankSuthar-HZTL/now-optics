import { GuidedAgentUrlConstants } from "@/constant/guided-sales.url.constant";
import { MeetingEvent } from "@/types/guided-sales.types";
import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";

export const getCommunicationDetails = (captchaToken: string) => {
  return axios.get(GuidedAgentUrlConstants.GET_COMMUNICATION_DETAILS, {
    headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
  });
};

export const getPatientTokenDetails = (user_id: string, captchaToken: string) => {
  return axios.get(
    GuidedAgentUrlConstants.GET_PATIENT_TOKEN_DETAILS.replace("{0}", user_id),
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );
};

export const getFittingHeight = (obj: any) => {
  return axios.post(GuidedAgentUrlConstants.GET_FH_DATA, obj);
};

export const getPupilDistance = (obj: any) => {
  return axios.post(GuidedAgentUrlConstants.GET_PD_DATA, obj);
};

export const startCallRecording = (call_id: string) => {
  return axios.put(
    GuidedAgentUrlConstants.START_CALL_RECORDING.replace("{0}", call_id)
  );
};

export const stopCallRecording = (record_id: string) => {
  return axios.put(
    GuidedAgentUrlConstants.STOP_CALL_RECORDING.replace("{0}", record_id)
  );
};

export const CreateMeetingEvent = async (
  eventData: MeetingEvent,
  captchaToken: string
) =>
  await axios.post(
    GuidedAgentUrlConstants.EVENT_CREATE,
    {
      ...eventData,
    },
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );

export const getEventNotification = async (
  communicationUserId: string,
  captchaToken: string
) =>
  await axios.get(
    GuidedAgentUrlConstants.GET_EVENT_NOTIFICATION + communicationUserId,
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );

export const SaveACSIdentifierAgent = async (acsId: string, captchaToken: string) => {
  return await axios.post(
    GuidedAgentUrlConstants.SAVE_ACS_IDENTIFIER_AGENT,
    {
      AscIdentifier: acsId
    },
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );
}

export const GetACSIdentifierAgent = async () => {
  return await axios.get(
    GuidedAgentUrlConstants.GET_ACS_IDENTIFIER_AGENT,
    {
      headers: { ...HeaderConfig().headers },
    }
  );
}
export const GetACSIdentifierPatient = async (captchaToken: string) => {
  return await axios.get(
    GuidedAgentUrlConstants.GET_ACS_IDENTIFIER_PATIENT,
    {
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );
}

export const getPatientOverview = async (patientId: string) =>
  await axios.get(
    GuidedAgentUrlConstants.GET_PATIENT_OVERVIEW.replace("{0}", patientId),
    HeaderConfig()
  );

export const getMyAccountProfilePicture = async (patientId: string) =>
  await axios.get(
    GuidedAgentUrlConstants.GET_PROFILE_PICTURE.replace("{0}", patientId),
    HeaderConfig()
  );