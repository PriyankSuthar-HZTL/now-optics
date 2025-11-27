import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { AddMasterLookupDTO, EditMasterLookupDTO, MasterLookupAPI } from "@/types/masterSetup.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const getMasterLookupGrid = async (
  viewDeactivatedMasterLookup: boolean,
  filters: string,
  params: TableQueryParamsDTO
): Promise<MasterLookupAPI> =>
  axios.get(SetupUrlConstants.GET_MASTERLOOKUP_GRID, {
    params: {
      showDeleted: viewDeactivatedMasterLookup,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const getMasterLookupDetailsById = (id: number) => {
  return axios.get(SetupUrlConstants.GET_MASTERLOOKUP_DETAILS.replace("{0}", id.toString()), { ...HeaderConfig() });
};

export const deleteMasterLookupById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_MASTERLOOKUP.replace("{0}", id.toString()), HeaderConfig());

export const getLookupTypesDropdown = () => {
  return axios.get(SetupUrlConstants.GET_MASTERLOOKUP_LOOKUP_TYPES_DROPDOWN, { ...HeaderConfig() });
};

export const addMasterLookup = async (data: AddMasterLookupDTO) =>
  axios.post(SetupUrlConstants.ADD_MASTERLOOKUP, data, HeaderConfig());

export const updateMasterLookup = async (data: EditMasterLookupDTO) =>
  axios.put(SetupUrlConstants.ADD_MASTERLOOKUP, data, HeaderConfig());

export const activateMasterLookup = async (id: number) =>
  axios.put(SetupUrlConstants.ACTIVATE_MASTERLOOKUP.replace("{0}", id.toString()), {}, HeaderConfig());
