import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { AddNewCityDTO, CityGridAPI, UpdateCityDTO } from "@/types/masterSetup.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const getCityGrid = async (
  viewDeactivatedCities: boolean,
  filters: string,
  params: TableQueryParamsDTO
): Promise<CityGridAPI> =>
  axios.get(SetupUrlConstants.GET_CITY_GRID, {
    params: {
      showDeleted: viewDeactivatedCities,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const getStatesDropdownFromCountryCode = (countryCode: string) => {
  return axios.get(SetupUrlConstants.GET_STATES_DROPDOWN.replace("{0}", countryCode), { ...HeaderConfig() });
};

export const getStatesDropdownFromCountryId = (countryId: string) => {
  return axios.get(SetupUrlConstants.GET_STATES_DROPDOWN_FROM_COUNTRY_ID.replace("{0}", countryId), { ...HeaderConfig() });
};

export const getCountyDropdownFromStateId = (stateId: string) => {
  return axios.get(SetupUrlConstants.GET_COUNTY_DROPDOWN.replace("{0}", stateId), { ...HeaderConfig() });
};

export const addNewCity = async (data: AddNewCityDTO) => axios.post(SetupUrlConstants.ADD_NEW_CITY, data, HeaderConfig());

export const deleteCityById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_CITY.replace("{0}", id.toString()), HeaderConfig());

export const getCityDetailsByCityId = (cityId: number) => {
  return axios.get(SetupUrlConstants.GET_CITY_DETAILS.replace("{0}", cityId.toString()), { ...HeaderConfig() });
};

export const updateCity = async (data: UpdateCityDTO) => axios.put(SetupUrlConstants.ADD_NEW_CITY, data, HeaderConfig());

export const activateCity = async (id: number) =>
  axios.put(SetupUrlConstants.ACTIVATE_CITY.replace("{0}", id.toString()), {}, HeaderConfig());
