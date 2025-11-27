import { SetupUrlConstants } from "@/constants/setup.url.constants";
import {
  AgeRestrictionFormData,
  AppointmentStatusUpdateDTO,
  AppointmentTypesFormDTO,
  DoubleBookingpayload,
  GeneralSettingsPayLoad,
  NonWorkingHourPayload,
  SchedulerNotesCayegoryDTO,
  SchedulerNotesForm,
  WorkingHourPayload,
} from "@/types/scheduler.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

//Appointment Type
export const GetAllSchedulerAppointmentTypes = async (
  viewDeactivatedAppointmentType: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_SCHEDULER_SETUP_APPOINTMENT_TYPE_GRID, {
    params: {
      showDeleted: viewDeactivatedAppointmentType,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const GetAllSchedulerAppointmentTypeMenu = async (
  storeExamRoomTypeId?: number | null
) =>
  axios.get(SetupUrlConstants.GET_ALL_SCHEDULER_SETUP_APPOINTMENT_TYPE, {
    params: {
      storeExamRoomTypeId,
    },
    ...HeaderConfig(),
  });

export const AddNewScheduler = async (data: AppointmentTypesFormDTO) =>
  axios.post(
    SetupUrlConstants.Add_NEW_SCHEDULER_SETUP_APPOINTMENT_TYPE,
    data,
    HeaderConfig()
  );

export const DeleteAppointmentType = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_APPOINTMENT_TYPE + id, HeaderConfig());

export const ActivateAppointment = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_APPOINTMENT_TYPE + id,
    {},
    HeaderConfig()
  );

export const GetAppointmentDetails = async (id: number) =>
  axios.get(SetupUrlConstants.GET_APPOINTMENT_TYPE + id, HeaderConfig());

export const UpdateNewScheduler = async (data: AppointmentTypesFormDTO) =>
  axios.put(SetupUrlConstants.UPDATE_APPOINTMENT_TYPE, data, HeaderConfig());

export const GetAppointmentExamTypes = async () =>
  axios.get(SetupUrlConstants.GET_APPOINTMENT_EXAM_TYPE, HeaderConfig());

//Appointment Status
export const GetAllSchedulerAppointmentStatus = async (
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_SCHEDULER_SETUP_APPOINTMENT_STATUS_GRID, {
    params: {
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const GetAppointmentStatusDetails = async (id: number) =>
  axios.get(SetupUrlConstants.GET_APPOINTMENT_STATUS + id, HeaderConfig());

export const UpdateAppointmentStatusDetails = async (
  data: AppointmentStatusUpdateDTO
) =>
  axios.put(SetupUrlConstants.UPDATE_APPOINTMENT_STATUS, data, HeaderConfig());

//Working Hours
export const GetAllWorkingHours = async (
  viewDeactivatedWorkingHour: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivatedWorkingHour,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }
  return axios.get(SetupUrlConstants.GET_ALL_SETUP_WORKING_HOUR_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const DeleteWorkingHour = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_WORKING_HOUR + id,
    HeaderConfig()
  );

export const ActivateWorkingHours = async (id: number) =>
  axios.put(SetupUrlConstants.ACTIVATE_WORKING_HOURS + id, {}, HeaderConfig());

export const AddWorkingHour = async (data: WorkingHourPayload) =>
  axios.post(
    SetupUrlConstants.Add_NEW_SETUP_WORKING_HOUR,
    data,
    HeaderConfig()
  );
//Schedular Notes
export const GetAllSchedulerNotes = async (
  viewDeactivatedAppointmentType: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string,
  districtIds?: string,
  brandIds?: string,
  stateIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivatedAppointmentType,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
    districtIds,
    stateIds,
    brandIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }
  if (!districtIds || districtIds === "undefined") {
    delete modifiedParams.districtIds;
  }
  if (!stateIds || stateIds === "undefined") {
    delete modifiedParams.stateIds;
  }
  if (!brandIds || brandIds === "undefined") {
    delete modifiedParams.brandIds;
  }

  return axios.get(SetupUrlConstants.GET_ALL_SETUP_SCHEDULER_NOTES_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const AddNewSchedulerNote = async (data: SchedulerNotesForm) =>
  axios.post(
    SetupUrlConstants.Add_NEW_SETUP_SCHEDULER_NOTES,
    data,
    HeaderConfig()
  );

export const DeleteSchedulerNote = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_SCHEDULER_NOTES + id,
    HeaderConfig()
  );

export const ActivateSchedulerNotes = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_SCHEDULER_NOTES + id,
    {},
    HeaderConfig()
  );

export const GetSchedulerNotesDetails = async (id: number) =>
  axios.get(SetupUrlConstants.GET_SETUP_SCHEDULER_NOTES + id, HeaderConfig());

export const UpdateNewSchedulerNotes = async (
  id: string,
  data: SchedulerNotesForm
) =>
  axios.put(
    SetupUrlConstants.UPDATE_SETUP_SCHEDULER_NOTES,
    { id, ...data },
    HeaderConfig()
  );
//Schedular Notes Category
export const GetAllSchedulerNotesCategory = async (
  viewDeactivatedAppointmentType: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_SETUP_SCHEDULER_NOTES_CATEGORY_GRID, {
    params: {
      showDeleted: viewDeactivatedAppointmentType,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const GetAllSchedulerNotesList = async () =>
  axios.get(
    SetupUrlConstants.GET_ALL_SETUP_SCHEDULER_NOTES_CATEGORY_LIST,
    HeaderConfig()
  );

export const AddNewSchedulerNoteCategory = async (
  data: SchedulerNotesCayegoryDTO
) =>
  axios.post(
    SetupUrlConstants.Add_NEW_SETUP_SCHEDULER_NOTES_CATEGORY,
    data,
    HeaderConfig()
  );

export const DeleteSchedulerNoteCategory = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_SCHEDULER_NOTES_CATEGORY + id,
    HeaderConfig()
  );

export const ActivateSchedulerNotesCategory = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_SCHEDULER_NOTES_CATEGORY + id,
    {},
    HeaderConfig()
  );

export const GetSchedulerNotesDetailsCategory = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_SETUP_SCHEDULER_NOTES_CATEGORY + id,
    HeaderConfig()
  );

export const UpdateNewSchedulerNotesCategory = async (
  id: number,
  data: SchedulerNotesCayegoryDTO
) =>
  axios.put(
    SetupUrlConstants.UPDATE_SETUP_SCHEDULER_NOTES_CATEGORY,
    { id, ...data },
    HeaderConfig()
  );

export const GetCompanyCategory = async () =>
  axios.get(SetupUrlConstants.GET_COMPANY_CATEGORY, HeaderConfig());
export const GetBrand = async () =>
  axios.get(SetupUrlConstants.GET_BRAND, HeaderConfig());
export const GetDistrict = async () =>
  axios.get(SetupUrlConstants.GET_DISTRICT, HeaderConfig());
export const GetStoreList = async (storeName: string) =>
  axios.get(SetupUrlConstants.GET_STORE + storeName, HeaderConfig());
export const GetStates = async (countryCode: string) =>
  axios.get(SetupUrlConstants.GET_STATE + countryCode, HeaderConfig());
// Double booking rule
export const GetAllDoubleBookingRules = async (
  viewDeactivatedAppointmentType: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivatedAppointmentType,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }
  return axios.get(SetupUrlConstants.GET_ALL_SETUP_DOUBLE_BOOKING_RULES_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const AddNewDoubleBookingRule = async (data: DoubleBookingpayload) =>
  axios.post(
    SetupUrlConstants.Add_NEW_DOUBLE_BOOKING_RULES,
    data,
    HeaderConfig()
  );

export const DeleteDoubleBookingRule = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_DOUBLE_BOOKING_RULES + id,
    HeaderConfig()
  );

export const ActivateDoubleBookingRule = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_DOUBLE_BOOKING_RULES + id,
    {},
    HeaderConfig()
  );

export const GetDoubleBookingRuleDeatils = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_SETUP_DOUBLE_BOOKING_RULES + id,
    HeaderConfig()
  );

export const UpdateDoubleBookingRule = async (data: DoubleBookingpayload) =>
  axios.put(
    SetupUrlConstants.UPDATE_SETUP_DOUBLE_BOOKING_RULES,
    data,
    HeaderConfig()
  );
// Age Registration Rules
export const GetAllAgeRestrictionRules = async (
  viewDeactivatedAppointmentType: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string,
  stateIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivatedAppointmentType,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
    stateIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }
  if (!stateIds || stateIds === "undefined") {
    delete modifiedParams.stateIds;
  }

  return axios.get(SetupUrlConstants.GET_ALL_SETUP_AGE_RESTRICTION_RULES_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const AddNewAgeRestrictionRule = async (data: AgeRestrictionFormData) =>
  axios.post(
    SetupUrlConstants.Add_NEW_AGE_RESTRICTION_RULES,
    data,
    HeaderConfig()
  );

export const DeleteAgeRestrictionRule = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_AGE_RESTRICTION_RULES + id,
    HeaderConfig()
  );

export const ActivateAgeRestrictionRule = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_AGE_RESTRICTION_RULES + id,
    {},
    HeaderConfig()
  );

export const GetAgeRestrictionDeatils = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_SETUP_AGE_RESTRICTION_RULES + id,
    HeaderConfig()
  );

export const UpdateAgeRestrictionRule = async (
  id: number,
  data: AgeRestrictionFormData
) =>
  axios.put(
    SetupUrlConstants.UPDATE_SETUP_AGE_RESTRICTION_RULES,
    { id, ...data },
    HeaderConfig()
  );
// General Settings
export const GetAllGenaralSettings = async (
  viewDeactivated: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivated,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }

  return axios.get(SetupUrlConstants.GET_ALL_SETUP_GENERAL_SETTINGS_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const AddNewGeneralSettings = async (data: GeneralSettingsPayLoad) =>
  axios.post(SetupUrlConstants.Add_NEW_GENERAL_SETTINGS, data, HeaderConfig());

export const DeleteGeneralSettings = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_GENERAL_SETTINGS + id,
    HeaderConfig()
  );

export const ActivateGeneralSettings = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_GENERAL_SETTINGS + id,
    {},
    HeaderConfig()
  );

export const GetGeneralSettingsDetails = async (id: number) =>
  axios.get(SetupUrlConstants.GET_SETUP_GENERAL_SETTINGS + id, HeaderConfig());

export const UpdateGeneralSettings = async (data: GeneralSettingsPayLoad) =>
  axios.put(
    SetupUrlConstants.UPDATE_SETUP_GENERAL_SETTINGS,
    { ...data },
    HeaderConfig()
  );

// Non Working Hours
export const GetAllNonWorkingHours = async (
  viewDeactivatedNonWorkingHour: boolean,
  filters: string,
  params: TableQueryParamsDTO,
  storeIds?: string,
  companyCategoryIds?: string
) => {
  const modifiedParams = {
    showDeleted: viewDeactivatedNonWorkingHour,
    filters,
    ...params,
    storeIds,
    companyCategoryIds,
  };
  if (!storeIds || storeIds === "undefined") {
    delete modifiedParams.storeIds;
  }
  if (!companyCategoryIds || companyCategoryIds === "undefined") {
    delete modifiedParams.companyCategoryIds;
  }
  return axios.get(SetupUrlConstants.GET_ALL_SETUP_NON_WORKING_HOUR_GRID, {
    params: {
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const DeleteNonWorkingHour = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_SETUP_NON_WORKING_HOUR + id,
    HeaderConfig()
  );

export const ActivateNonWorkingHours = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_NON_WORKING_HOURS + id,
    {},
    HeaderConfig()
  );

export const GetNonWorkingHourById = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_NON_WORKING_HOUR_BY_ID + id,
    HeaderConfig()
  );
};

export const AddNonWorkingHour = async (data: NonWorkingHourPayload) =>
  axios.post(SetupUrlConstants.ADD_NEW_NON_WORKING_HOUR, data, HeaderConfig());

export const UpdateNonWorkingHour = async (data: NonWorkingHourPayload) =>
  axios.post(SetupUrlConstants.ADD_NEW_NON_WORKING_HOUR, data, HeaderConfig());

export const getConfigurationByCode = async (code: string) => {
  return axios.get(
    SetupUrlConstants.GET_FUTURE_DAY_RESTRICTION.replace("{0}", code),
    HeaderConfig()
  );
};

export const getAllMasterLookupByType = async (lookupType: string) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_MASTER_LOOKUP_BY_TYPE.replace("{0}", lookupType),
    HeaderConfig()
  );
};

export const GetWorkingHoursById = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_WORKING_HOURS_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const UpdateWorkingHours = async (data: WorkingHourPayload) => {
  return axios.put(
    SetupUrlConstants.UPDATE_SETUP_WORKING_HOUR,
    data,
    HeaderConfig()
  );
};

export const UpdateNonWorkingHours = async (data: NonWorkingHourPayload) => {
  return axios.put(
    SetupUrlConstants.UPDATE_NON_WORKING_HOUR,
    data,
    HeaderConfig()
  );
};

export const GetLaneTypes = async () => {
  return axios.get(SetupUrlConstants.GET_LANE_TYPE, HeaderConfig());
};
