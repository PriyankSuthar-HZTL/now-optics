import { SetupUrlConstants } from "@/constants/setup.url.constants";

import {
  AddNewCountyDTO,
  AddNewPaperCaptureSubcategoryDTO,
  AddNewZipDTO,
  FormDataCompanyTypeDTO,
  MessageFormDTO,
  PatientNoteCategoryFormDTO,
  UpdateConfigDTO,
  updateCountyDTO,
  UpdatePaperCaptureSubcategoryDTO,
  UpdateZipDTO,
} from "@/types/masterSetup.types";

import {
  UpdateStateFormDTO,
} from "@/types/master-setup.types";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const GetAllCounty = async (
  viewDeactivatedCounties: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_COUNTY, {
    params: {
      showDeleted: viewDeactivatedCounties,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const DeleteCounty = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_COUNTY.replace("{0}", id.toString()),
    HeaderConfig()
  );

export const ActivateCounty = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_COUNTY.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );

export const GetALLCountriesDropdown = () => {
  return axios.get(SetupUrlConstants.GET_ALL_COUNTRY, HeaderConfig());
};

export const AddNewCounty = async (data: AddNewCountyDTO) =>
  axios.post(SetupUrlConstants.ADD_NEW_COUNTY, data, HeaderConfig());

export const updateCounty = async (data: updateCountyDTO) =>
  axios.put(SetupUrlConstants.UPDATE_COUNTY, data, HeaderConfig());

// State Tab
export const GetAllStateForTable = async (
  viewDeactivatedCounties: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_STATE, {
    params: {
      showDeleted: viewDeactivatedCounties,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const DeleteState = async (id: number) =>
  axios.delete(SetupUrlConstants.REMOVE_STATE + id, HeaderConfig());

export const ActivateState = async (id: number) =>
  axios.put(SetupUrlConstants.ACTIVATE_STATE + id, {}, HeaderConfig());

export const GetZipGrid = async (
  viewDeactivatedZips: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ZIPCODE_GRID, {
    params: {
      showDeleted: viewDeactivatedZips,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const DeleteZip = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_ZIP.replace("{0}", id.toString()),
    HeaderConfig()
  );

export const AddNewState = async (data: UpdateStateFormDTO) =>
  axios.post(SetupUrlConstants.CREATE_NEW_STATE, data, HeaderConfig());

export const UpdateState = async (data: UpdateStateFormDTO) =>
  axios.put(SetupUrlConstants.UPDATE_STATE, data, HeaderConfig());

export const ActivateZip = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_ZIP.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );

export const GetPostalTypesDropdown = () => {
  return axios.get(SetupUrlConstants.GET_POSTAL_TYPES_DROPDOWN, HeaderConfig());
};

export const GetTimezoneTypesDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_TIMEZONE_TYPES_DROPDOWN,
    HeaderConfig()
  );
};

export const GetCities = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_CITIES_DROPDOWN.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const updateZip = async (data: UpdateZipDTO) => {
  return axios.put(SetupUrlConstants.UPDATE_ZIP, data, HeaderConfig());
};

export const AddNewZip = async (data: AddNewZipDTO) =>
  axios.post(SetupUrlConstants.ADD_NEW_ZIP, data, HeaderConfig());

export const GetConfigurationGrid = async (
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_CONFIGURATION_GRID, {
    params: {
      ...params,
      filters,
    },
    ...HeaderConfig(),
  });

// Message Tab
export const GetAllMessage = async (
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_MESSAGES, {
    params: {
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const GetMessageDetails = async (id: number, code: string) =>
  axios.get(
    SetupUrlConstants.GET_MESSAGE_DETAIL + id + "/" + code,
    HeaderConfig()
  );

export const UpdateMessage = async (data: MessageFormDTO) => {
  return axios.put(SetupUrlConstants.UPDATE_MESSAGE, data, HeaderConfig());
};

export const GetConfigById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_CONFIGURATION_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const updateConfig = async (data: UpdateConfigDTO) =>
  axios.put(SetupUrlConstants.UPDATE_CONFIGURATION_BY_ID, data, HeaderConfig());

// PatientNoteCategory
export const GetAllPatientNoteCategory = async (
  viewDeactivatedCountry: boolean,
  filters: string,
  params: TableQueryParamsDTO) => {
  return axios.get(
    SetupUrlConstants.GET_PATIENTNOTECATEGORY_GRID, {
    params: {
      showDeleted: viewDeactivatedCountry,
      filters,
      ...params,
    },
    ...HeaderConfig()
  }
  );
}

export const ActivatePatientNoteCategory = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_PATIENTNOTECATEGORY + id,
    {},
    HeaderConfig()
  );

export const DeletePatientNoteCategory = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_PATIENTNOTECATEGORY + id,
    HeaderConfig()
  );

export const UpdatePatientNoteCategory = async (data: PatientNoteCategoryFormDTO) => {
  return axios.put(SetupUrlConstants.UPDATE_PATIENTNOTECATEGORY, data, HeaderConfig());
};

export const AddNewPatientNoteCategory = async (data: PatientNoteCategoryFormDTO) =>
  axios.post(SetupUrlConstants.ADD_PATIENTNOTECATEGORY, data, HeaderConfig());

export const GetPatientNoteCategoryById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_PATIENTNOTECATEGORY_DETAIL + id,
    HeaderConfig()
  );
};





export const GetPaperCaptureSubcategoryGrid = async (
  viewDeactivatedPaperCaptureSubcategory: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_PAPERCAPTURESUBCATEGORY_GRID, {
    params: {
      showDeleted: viewDeactivatedPaperCaptureSubcategory,
      ...params,
      filters,
    },
    ...HeaderConfig(),
  });

export const DeletePaperCaptureSubcategory = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_PAPERCAPTURESUBCATEGORY.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );

export const ActivatePaperCaptureSubcategory = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_PAPERCAPTURESUBCATEGORY.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );

export const PaperCaptureCategoriesDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_PAPERCAPTURESUBCATEGORY_DROPDOWN,
    HeaderConfig()
  );
};

export const AddNewPaperCaptureSubcategory = async (
  data: AddNewPaperCaptureSubcategoryDTO
) =>
  axios.post(
    SetupUrlConstants.ADD_NEW_PAPERCAPTURESUBCATEGORY,
    data,
    HeaderConfig()
  );

export const GetPaperCaptureSubcategoryById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_PAPERCAPTURESUBCATEGORY_BY_ID.replace(
      "{0}",
      id.toString()
    ),
    HeaderConfig()
  );
};

export const UpdatePaperCaptureSubcategory = async (
  data: UpdatePaperCaptureSubcategoryDTO,
  id: number
) => {
  return axios.put(
    SetupUrlConstants.UPDATE_PAPERCAPTURESUBCATEGORY.replace(
      "{0}",
      id.toString()
    ),
    data,
    HeaderConfig()
  );
};


// Tax Entity.
export const GetAllTaxEntity = async (
  filters: string,
  params: TableQueryParamsDTO) => {
  return axios.get(
    SetupUrlConstants.GET_TAX_ENTITY_GRID, {
    params: {
      filters,
      ...params,
    },
    ...HeaderConfig()
  }
  );
}

export const DeleteTaxEntity = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_TAX_ENTITY + id,
    HeaderConfig()
  );

export const UpdateTaxEntity = async (data: PatientNoteCategoryFormDTO) => {
  return axios.put(SetupUrlConstants.UPDATE_TAX_ENTITY, data, HeaderConfig());
};

export const AddNewTaxEntity = async (data: PatientNoteCategoryFormDTO) =>
  axios.post(SetupUrlConstants.ADD_NEW_TAX_ENTITY, data, HeaderConfig());

export const GetTaxEntityById = (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_TAX_ENTITY_BY_ID + id,
    HeaderConfig()
  );
};

export const GetDetailByPostalCode = (postalCode: string) => {
  return axios.get(
    SetupUrlConstants.GET_DETAIL_BY_POSTAL_CODE + postalCode,
    HeaderConfig()
  );
};

export const GetCompanyTypeGrid = async (
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_COMPANY_TYPE_GRID, {
    params: { ...params, filters: filter },
    ...HeaderConfig(),
  });

  export const getCompanyTypeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_COMPANY_TYPE_BY_ID.replace(
      '{id}',
      id.toString()
    ),
    HeaderConfig()
  );

  export const EditCompanyType = (data: FormDataCompanyTypeDTO) => {
    const url = SetupUrlConstants.UPDATE_COMPANY_TYPE;
    return axios.put<FormDataCompanyTypeDTO>(url, data, HeaderConfig());
  };


export const GetAllFailedQueueRequest = async (
  showFailedFlag:boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_FAILED_QUEUE_REQUEST, {
    params: {
      showFailed:showFailedFlag,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });


export const ReQueueFailedQueueRequest = async (data:Number[]) =>
axios.post(SetupUrlConstants.RE_QUEUE_FAILED_QUEUE_REQUEST, 
    data,
    HeaderConfig(),
  );

export const GetAllTrackingInfo= async (
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_TRACKING_INFO_WITH_GRID, {
    params: {
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });


export const DescriptionFilterDropdown = async() =>
  axios.get(SetupUrlConstants.GET_DESC_FILTER_DROPDOWN,{
    ...HeaderConfig()
  })