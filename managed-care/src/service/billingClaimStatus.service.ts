import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { ManagedCareUrlConstants } from "../constants/managedCare.url.constants";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { BillingClaimPayload } from "@/types/billingClaim";

export const GetBillingClaimStatusDropdownData = () => {
  return axios.get(
    ManagedCareUrlConstants.GET_BILLING_CLAIM_STATUS_DROPDOWN_DATA,
    {
      ...HeaderConfig(),
    }
  );
};

export const GetBillingClaimStatusGridData = (
  params: TableQueryParamsDTO,
  showDeleted: boolean
) => {
  return axios.get(ManagedCareUrlConstants.GET_BILLING_CLAIM_STATUS_GRID_DATA, {
    params: { ...params, showDeleted },
    ...HeaderConfig(),
  });
};

export const AddBilingClaimStatus = (data: BillingClaimPayload) => {
  return axios.post(
    ManagedCareUrlConstants.ADD_BILLING_CLAIM_STATUS,
    data,
    HeaderConfig()
  );
};

export const UpdateBillingClaimStatus = (data: BillingClaimPayload) => {
  return axios.put(
    ManagedCareUrlConstants.UPDATE_BILLING_CLAIM_STATUS,
    data,
    HeaderConfig()
  );
};
export const GetBillingClaimStatusById = (id: number) => {
  return axios.get(
    ManagedCareUrlConstants.BILLING_CLAIM_STATUS_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const DeleteBillingClaimStatus = (id: number) => {
  return axios.delete(
    ManagedCareUrlConstants.DELETE_BILLING_CLAIM_STATUS.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const ActivateBillingClaimStatus = (id: number) => {
  return axios.put(
    ManagedCareUrlConstants.ACTIVATE_BILLING_CLAIM_STATUS.replace(
      "{0}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );
};
