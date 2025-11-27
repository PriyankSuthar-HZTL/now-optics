import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";
import {
  AddClaimStatusTrackingRemarkPayload,
  ClaimHcfaFormData,
  UpdateClaimStatusPayload,
} from "../types/claims.types";

export const GetClaimsGridData = (params: TableQueryParamsDTO) => {
  return axios.get(ManagedCareUrlConstants.GET_CLAIMS_GRID_DATA, {
    params: params,
    ...HeaderConfig(),
  });
};

export const UpdateClaimStatus = (data: UpdateClaimStatusPayload) => {
  return axios.put(ManagedCareUrlConstants.UPDATE_CLAIM_STATUS, data, {
    ...HeaderConfig(),
  });
};

export const GetClaimHcfaPdf = (claimId: number, isFormBlank: boolean) => {
  return axios.get(
    ManagedCareUrlConstants.GET_CLAIM_HCFA_PDF.replace(
      "{0}",
      claimId?.toString()
    ),
    {
      params: {
        isBlank: isFormBlank,
      },
      ...HeaderConfig(),
    }
  );
};

export const GetClaimHcfaData = (claimId: number) => {
  return axios.get(
    ManagedCareUrlConstants.GET_CLAIM_HCFA_DATA.replace(
      "{0}",
      claimId?.toString()
    ),
    HeaderConfig()
  );
};

export const UpdateClaimHcfaData = (data: ClaimHcfaFormData) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_CLAIM_HCFA_DATA,
    data,
    HeaderConfig()
  );
};

export const GetClaimDetailsGridData = (
  claimId: number,
  params: TableQueryParamsDTO
) => {
  return axios.get(
    ManagedCareUrlConstants.GET_CLAIM_DETAILS_GRID_DATA.replace(
      "{0}",
      claimId?.toString()
    ),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
};

export const GetClaimStatusTrackingGridData = (
  claimId: number,
  params: TableQueryParamsDTO
) => {
  return axios.get(
    ManagedCareUrlConstants.GET_CLAIM_STATUS_TRACKING_GRID_DATA.replace(
      "{0}",
      claimId?.toString()
    ),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
};

export const AddClaimStatusTrackingRemark = (
  data: AddClaimStatusTrackingRemarkPayload
) => {
  return axios.post(
    ManagedCareUrlConstants.ADD_CLAIM_STATUS_TRACKING_ADD_REMARK,
    data,
    HeaderConfig()
  );
};
