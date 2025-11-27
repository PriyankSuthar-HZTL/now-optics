import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@root/patient/src/constants/patient.url.constants";
import { GetQueryParamsType } from "@root/patient/src/types/common.types";
import { UpdatePaperCapturePayloadType } from "@root/patient/src/types/paperCapture.types";

export const getPaperCapture = async (
  patientId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_PAPER_CAPTURE.replace("{0}", patientId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getPaperCaptureDetails = async (
  patientId: number,
  paperCaptureId: number
) =>
  await axios.get(
    PatientUrlConstants.GET_PAPER_CAPTURE_DETAILS.replace(
      "{0}",
      patientId.toString()
    ).replace("{1}", paperCaptureId.toString()),
    {
      ...HeaderConfig(),
    }
  );

export const deletePaperCapture = async (
  patientId: number,
  paperCaptureId: number
) =>
  await axios.delete(
    PatientUrlConstants.DELETE_PAPER_CAPTURE.replace(
      "{0}",
      patientId.toString()
    ).replace("{1}", paperCaptureId.toString()),
    {
      ...HeaderConfig(),
    }
  );

export const updatePaperCapture = async (
  patientId: number,
  payload: UpdatePaperCapturePayloadType,
  recaptchaToken?: string
) =>
  await axios.put(
    PatientUrlConstants.UPDATE_PAPER_CAPTURE.replace(
      "{0}",
      patientId.toString()
    ),
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: recaptchaToken,
      },
    }
  );
