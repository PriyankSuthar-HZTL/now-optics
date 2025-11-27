import { VoOrderProcessingUrl } from "@/constants/voOrderProcessing.url.constants";
import { ValidateMeasurementPayload } from "@/types/voOrderProcessing.type";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

// captcha
export const AddPaperCapture = (
  patientId: number,
  data: any,
  captchaToken?: string
) => {
  return axios.post(
    VoOrderProcessingUrl.ADD_PAPER_CAPTURE.replace("{0}", `${patientId}`),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        "Content-Type": "multipart/form-data",
        RecaptchaToken: captchaToken,
      },
    }
  );
};

export const getPaperCaptureSubCategoryCode = async () => {
  return axios.get(
    VoOrderProcessingUrl.GET_PAPER_CAPTURE_VO_TOOL_ID,
    HeaderConfig()
  );
};

export const validateMeasurementWindow = async (payload: ValidateMeasurementPayload, RecaptchaToken: string) => {
  return axios.post(VoOrderProcessingUrl.VALIDATE_MEASUREMENT, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: RecaptchaToken,
    },
  });
}
