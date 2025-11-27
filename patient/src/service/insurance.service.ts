import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { AddInsurancePayloadType } from "@/types/Patient.types";
import { GetQueryParamsType } from "@/types/common.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const getAllInsurance = async (
  patientId: string,
  statusType: string,
  params: GetQueryParamsType,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_ALL_INURANCE.replace("{0}", patientId).replace(
      "{1}",
      statusType
    ),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getInsuranceCarriersByStoreId = async (
  storeId: string,
  type: string
) =>
  await axios.get(
    PatientUrlConstants.GET_INSURANCE_CARRIERS_BY_STORE_ID.replace(
      "{0}",
      storeId
    ).replace("{1}", type),
    {
      ...HeaderConfig(),
    }
  );

export const GetInsurancePlansByCarrierId = async (
  storeId: string,
  carrierId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_INSURANCE_PLANS_BY_CARRIER_ID.replace(
      "{0}",
      storeId
    ).replace("{1}", carrierId),
    {
      ...HeaderConfig(),
    }
  );

export const GetInsuranceCarrierCredentialByInsuranceCarrierAndStore = async (
  carrierId: string,
  storeId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_INSURANCE_CARRIER_CREDENTIAL_BY_INSURANCE_CARRIER_AND_STORE.replace(
      "{0}",
      carrierId
    ).replace("{1}", storeId),
    {
      ...HeaderConfig(),
    }
  );

export const GetAllMasterLookUpByLookupType = (LookupType: string) => {
  return axios.get(
    PatientUrlConstants.GET_ALL_MASTER_LOOKUP_BY_LOOKUP_TYPE.replace(
      "{0}",
      LookupType
    ),
    HeaderConfig()
  );
};

export const GetAllActivePaperCaptureSubCategory = (
  categoryId: string,
  isFromInsurance: boolean = false
) => {
  let queryParams = "";

  if (isFromInsurance) {
    queryParams = `?IsFromInsuranceScreen=${isFromInsurance}`;
  }

  return axios.get(
    PatientUrlConstants.GET_ALL_ACTIVE_PAPER_CAPTURE_SUB_CATEGORIES.replace(
      "{0}",
      categoryId
    ) + queryParams,
    HeaderConfig()
  );
};

// captch
export const AddPaperCapture = (
  patientId: string,
  data: any,
  captchaToken?: string
) => {
  return axios.post(
    PatientUrlConstants.ADD_PAPER_CAPTURE.replace("{0}", patientId),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        "Content-Type": "multipart/form-data",
        recaptchaToken: captchaToken,
      },
    }
  );
};

export const GetScannedFiles = (storeId: string) => {
  return axios.get(
    PatientUrlConstants.GET_SCANNED_FILES.replace("{0}", storeId),
    HeaderConfig()
  );
};

export const AddInsurance = (data: AddInsurancePayloadType) => {
  return axios.post(PatientUrlConstants.ADD_INSURANCE, data, HeaderConfig());
};

export const GetInsuranceById = (insuranceId: string) => {
  return axios.get(
    PatientUrlConstants.GET_INSURANCE_BY_ID.replace("{0}", insuranceId),
    HeaderConfig()
  );
};

export const UpdateInsurance = (data: AddInsurancePayloadType) => {
  return axios.put(PatientUrlConstants.UPDATE_INSURANCE, data, HeaderConfig());
};

export const DeleteInsurance = (insuranceId: number) => {
  return axios.delete(
    PatientUrlConstants.DELETE_INSURANCE.replace("{0}", insuranceId.toString()),
    HeaderConfig()
  );
};

export const GetBenefitSheetByInsurancePlanId = (insurancePlanId: string) => {
  return axios.get(
    PatientUrlConstants.GET_BENEFIT_SHEET_BY_INSURANCE_PLAN_ID.replace(
      "{0}",
      insurancePlanId
    ),
    HeaderConfig()
  );
};

export const GetInsuranceCarrierExpirationDate = async (
  carrierId: string,
  storeId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_INSURANCE_CARRIER_EXPIRATION_DATE.replace(
      "{0}",
      carrierId
    ).replace("{1}", storeId),
    {
      ...HeaderConfig(),
    }
  );
