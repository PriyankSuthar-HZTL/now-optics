import axios from "axios";
import { IrisUrlConstants } from "../constants/iris.url.constants";
import { HeaderConfig } from "../config/headerConfig";
import { AdvancedSearchFormPayloadType } from "../types/AdvancedSearchForm.types";

export const GetProductSearchData = (searchTerm: string) => {
  return axios.get(
    IrisUrlConstants.PRODUCT_SEARCH.replace(
      "{*}",
      encodeURIComponent(searchTerm)
    )
  );
};


export const GetAllProductSearchData = (searchTerm: string, page = 1, limit = 21) => {
  return axios.get(
    IrisUrlConstants.ALL_PRODUCT_SEARCH,
    {
      params: {
        q: searchTerm,
        version: "v2",
        start: (page - 1) * limit,
        rows: limit,
        filter: "mIsWebEnabled_uFilter:true"
      }
    }
  );
};

export const GetAllProductAutoSuggestData = (searchTerm: string) => {
  return axios.get(
    IrisUrlConstants.ALL_PRODUCT_AUTOSUGGEST,
    {
      params: {
        q: searchTerm,
        "topQueries.count": "1",
        "promotedSuggestions.count": "2",
        "keywordSuggestions.count": "5",
        "inFields.count": "0",
        "popularProducts.count": "6",
        "popularProducts.fields": "title,doctype,frame_type"
      }
    }
  );
};

export const GetOrderSearchData = async (searchTerm: string, storeId: string) =>
  await axios.get(
    IrisUrlConstants.ORDER_SEARCH.replace("{0}", storeId).replace(
      "{1}",
      searchTerm
    ),
    HeaderConfig()
  );

export const GetPatientSearchData = async (
  searchTerm: string,
  numberOfRecords: string
) =>
  await axios.get(
    IrisUrlConstants.PATIENT_SEARCH.replace("{0}", searchTerm).replace(
      "{1}",
      numberOfRecords
    ),
    HeaderConfig()
  );


export const GetPatientAppointements = (patientId: string, storeId: string) => {
  return axios.get(
    IrisUrlConstants.PATIENT_APPOINTMENTS.replace("{0}", patientId).replace(
      "{1}",
      storeId
    ),
    HeaderConfig()
  );
};

export const GetExamTypes = (storeId: string, patientId: string) => {
  return axios.get(
    IrisUrlConstants.EXAM_TYPES.replace("{0}", storeId).replace(
      "{1}",
      patientId
    ),
    HeaderConfig()
  );
};

export const GetAdvancedSearchData = async (
  data: AdvancedSearchFormPayloadType
) =>
  await axios.post(
    IrisUrlConstants.PATIENT_ADVANCED_SEARCH,
    data,
    HeaderConfig()
  );
