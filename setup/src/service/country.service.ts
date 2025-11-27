import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { CountryFormDTO } from "@/types/master-setup.types";

// Get all the countries
export const GetAllCountriesForTable = async (
    viewDeactivatedCountry: boolean,
    filters: string,
    params: TableQueryParamsDTO) => {
    return axios.get(
        SetupUrlConstants.GET_ALL_COUNTRIES_IN_MASTER_SETUP, {
        params: {
            showDeleted: viewDeactivatedCountry,
            filters,
            ...params,
        },
        ...HeaderConfig()
    }
    );
}

// Delete country
export const DeleteCountry = async (id: number) =>
    axios.delete(SetupUrlConstants.DELETE_COUNTRY_IN_MASTER_SETUP + id, HeaderConfig());

// get sinle country

export const GetCountryDetails = async (id: number) =>
    axios.get(SetupUrlConstants.GET_COUNTRY_DETAIL + id, HeaderConfig());


// Update Country
export const UpdateCountry = async (
    data: CountryFormDTO
) =>
    axios.put(
        SetupUrlConstants.UPDATE_COUNTRY_DETAIL,
        data,
        HeaderConfig()
    );

// add new country
export const AddNewCountry = async (
    data: CountryFormDTO
) => axios.post(
    SetupUrlConstants.CREATE_NEW_COUNTRY,
    data,
    HeaderConfig()
);

// activate appointment
export const ActivateCountry = async (id: number) =>
    axios.put(
        SetupUrlConstants.ACTIVATE_COUNTRY + id,
        {},
        HeaderConfig()
    );
