import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { BasicDetailsData, DistributionForm, LabData } from "@/types/DistributionCenter.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const GetDistributionCenterGrid = async (
  params: TableQueryParamsDTO,
  showDeleted: boolean,
  filters: string
) =>
  axios.get(SetupUrlConstants.GET_DISTRIBUTION_GRID, {
    params: { ...params, showDeleted, filters },
    ...HeaderConfig(),
  });

export const DeleteDistributionCenter = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_DISTRIBUTION + id, {
    ...HeaderConfig(),
});

export const UpdateDistributionCenter = async (id: number) =>
  axios.put(SetupUrlConstants.UPDATE_DISTRIBUTION + id, {}, HeaderConfig());


export const GetOrderSetupLabType = async () => axios.get(SetupUrlConstants.GET_LAB_TYPE, {
  ...HeaderConfig(),
});

export const GetDistributionDetails = async (id: number) => axios.get(SetupUrlConstants.GET_DISTRIBUTION + id, HeaderConfig());

export const GetZipCodeDetails = async (postalCode: string) => axios.get(SetupUrlConstants.GET_ZIP_CODE_DETAILS, {
  params: {postalCode},
  ...HeaderConfig()
});

export const AddNewDistribution = async (data: DistributionForm) => axios.post(SetupUrlConstants.ADD_DISTRIBUTION, data, HeaderConfig());

export const UpdateBasicDetails = async (data: BasicDetailsData) => axios.put(SetupUrlConstants.UPDATE_BASIC_DETAILS, data, HeaderConfig());

export const UpdateLabDetails = async (data: LabData) => axios.put(SetupUrlConstants.UPDATE_LAB_TYPE, data, HeaderConfig());