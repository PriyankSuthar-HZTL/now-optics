import { SetupUrlConstants } from "@/constants/setup.url.constants";
import {
  AddRelationshipTypeDTO,
  RelationshipTypeDTO,
  RelationshipTypeGridDTO,
} from "@/types/masterSetup.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const getRelationshipTypeGrid = async (
  viewDeactivatedRelationshipType: boolean,
  filters: string,
  params: TableQueryParamsDTO
): Promise<RelationshipTypeGridDTO> =>
  axios.get(SetupUrlConstants.GET_RELATIONSHIPTYPE_GRID, {
    params: {
      showDeleted: viewDeactivatedRelationshipType,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const getRelationshipTypeDetailsById = (id: number) => {
  return axios.get(SetupUrlConstants.GET_RELATIONSHIPTYPE_DETAILS.replace("{0}", id.toString()), { ...HeaderConfig() });
};

export const deleteRelationshipTypeById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_RELATIONSHIPTYPE.replace("{0}", id.toString()), HeaderConfig());

export const getLookupTypesDropdown = () => {
  return axios.get(SetupUrlConstants.GET_MASTERLOOKUP_LOOKUP_TYPES_DROPDOWN, { ...HeaderConfig() });
};

export const addRelationshipType = async (data: AddRelationshipTypeDTO) =>
  axios.post(SetupUrlConstants.ADD_RELATIONSHIPTYPE, data, HeaderConfig());

export const updateRelaionshipType = async (data: RelationshipTypeDTO) =>
  axios.put(SetupUrlConstants.ADD_RELATIONSHIPTYPE, data, HeaderConfig());

export const activateRelationshipType = async (id: number) =>
  axios.put(SetupUrlConstants.ACTIVATE_RELATIONSHIPTYPE.replace("{0}", id.toString()), {}, HeaderConfig());
