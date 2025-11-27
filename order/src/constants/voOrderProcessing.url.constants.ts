

export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const VoOrderProcessingUrl = {
  // captcha
  ADD_PAPER_CAPTURE: BASE_URL_REST_API + "patient/{0}/PatientPaperCapture",
  GET_PAPER_CAPTURE_VO_TOOL_ID:
    BASE_URL_REST_API +
    "mastersetup/configuration/code/VOPaperCaptureSubCategoryCode",
  VALIDATE_MEASUREMENT : BASE_URL_REST_API + "order/ValidateMeasurementWindow",
};
