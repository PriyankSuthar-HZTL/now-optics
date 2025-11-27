import { OrderUrlConstants } from "@/constants/order.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const fetchInsuranceGrid = (cartId: string) => {
  return axios.get(
    OrderUrlConstants.FETCH_INSURANCE_GRID.replace("{0}", cartId),
    HeaderConfig()
  );
};

export const fetchInsuranceByPatientId = (patientId: string) => {
  return axios.get(
    OrderUrlConstants.FETCH_INSURANCE_BY_PATIENT_ID.replace("{0}", patientId),
    HeaderConfig()
  );
};

export const deleteInsurance = (subpath: string) => {
  return axios.delete(
    OrderUrlConstants.DELETE_INSURANCE.concat(subpath),
    HeaderConfig()
  );
};

export const updateCopay = (payload: any, gReCaptchaToken?: string | null) => {
  return axios.put(OrderUrlConstants.UPDATE_COPAY, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};

export const getBenefitSheetByInsurancePlanId = (insurancePlanId: string) => {
  return axios.get(
    OrderUrlConstants.GET_BENEFIT_SHEET_BY_INSURANCE_PLAN_ID.replace(
      "{0}",
      insurancePlanId
    ),
    HeaderConfig()
  );
};

export const updateCopayAsPerPlanSetup = (
  payload: any,
  gReCaptchaToken?: string | null
) => {
  return axios.post(OrderUrlConstants.UPDATE_COPAY_AS_PLAN_SETUP, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};
