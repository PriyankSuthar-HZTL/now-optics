import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { HomeUrlConstants } from "@/constants/home.url.constants";
import {
  CreateAppointmentSelfCheckInPayload,
  CreateAppointmentSelfCheckInResDTO,
  CreateSelfCheckInReservationDTO,
  CreateSelfCheckInReservationPayload,
  GetNextWalkInSlotResponseDTO,
  NewPatientDTO,
  PatientSearchDTO,
} from "@/types/bookEyeExamSteps.types";
import { BRAND } from "@root/host/src/constants/common.constants";

export const GetUserStoreDetails = (storeId: string, date: string) =>
  axios.get(
    HomeUrlConstants.STORE_LOCATOR_STORE_ID.replace("{0}", storeId).replace(
      "{1}",
      date
    ),
    HeaderConfig()
  );
export const GetUserStoreDetailsByName = (storeName: string, date: string) =>
  axios.get(
    HomeUrlConstants.STORE_LOCATOR_STORE_NAME.replace("{0}", storeName)
      .replace("{1}", date)
      .replace("{2}", storeName),
    HeaderConfig()
  );
export const GetUserStoreContent = (storeId: string) =>
  axios.get(
    HomeUrlConstants.STORE_LOCATOR_CONTENT.replace("{0}", storeId).replace(
      "{1}",
      storeId
    ), // change to storeId
    HeaderConfig()
  );

export const GetAllWebSchedulerVisibleAppointmentTypes = () =>
  axios.get(
    HomeUrlConstants.SCHEDULER_SETUP_VISIBLE_APPOINTMENT_TYPE_WEB,
    HeaderConfig()
  );

export const searchPatient = (data: PatientSearchDTO, captchaToken?: string) =>
  axios.post(HomeUrlConstants.PATIENT_WEB_SEARCH, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: captchaToken,
    },
  });

export const GetSlotsForWebScheduler = (
  StoreId: number,
  AppointmentDate: string,
  AppointmentTypeId: number,
  PatientDob: string
) =>
  axios.post(
    HomeUrlConstants.SCHEDULER_GET_SLOTS_FOR_WEBSCHEDULER,
    {
      StoreId,
      AppointmentDate,
      AppointmentTypeId,
      PatientDob,
    },
    HeaderConfig()
  );

export const CreateNewPatient = (data: NewPatientDTO, captchaToken?: string) =>
  axios.post(HomeUrlConstants.CREATE_NEW_PATIENT, data, {
    headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
  });

export const GetAuthenticatedStoreLocatorGrid = (
  pageNumber: string,
  searchText?: string
) => {
  let url = HomeUrlConstants.STORE_LOCATOR_GRID_AUTHENTICATED.replace(
    "{0}",
    pageNumber
  );

  if (searchText) {
    url = url + `&search=${searchText}`;
  }
  return axios.get(url, HeaderConfig());
};
export const GetPublicStoreLocatorGrid = (
  pageNumber: string,
  searchText?: string,
  brandName?: string,
  latitude?: string,
  longitude?: string,
  sortDescending?: boolean
) => {
  let url = HomeUrlConstants.STORE_LOCATOR_GRID_PUBLIC.replace(
    "{0}",
    pageNumber
  );
  if (searchText) {
    url = url + `&search=${searchText}`;
  }
  if (brandName) {
    url = url + `&brandName=${brandName}`;
  }
  if (latitude && longitude) {
    url =
      url +
      `&latitude=${latitude}&longitude=${longitude}&sortField=Distance&sortDescending=false`;
  }

  url = url + `&brandName=${BRAND.SO}`;

  return axios.get(url, HeaderConfig());
};

export const getMyAccountProfileData = async (patientId: string) =>
  await axios.get(
    HomeUrlConstants.GET_MY_ACCOUNT_PROFILE.replace("{0}", patientId),
    HeaderConfig()
  );

export const getNextSlotForWalkinPatient = (
  StoreId: number,
  AppointmentTypeId: number,
  PatientDob: string
) =>
  axios.post<GetNextWalkInSlotResponseDTO>(
    HomeUrlConstants.GET_NEXT_SLOT_PATIENT_SELF_CHECK_IN,
    {
      StoreId,
      AppointmentTypeId,
      PatientDob,
    },
    HeaderConfig()
  );

export const createWalkinAppointmentReservation = (
  data: CreateSelfCheckInReservationPayload
) =>
  axios.post<CreateSelfCheckInReservationDTO>(
    HomeUrlConstants.CREATE_RESERVATION_SELF_CHECK_IN_SLOT,
    {
      ...data,
    },
    HeaderConfig()
  );

export const createWalkinAppointment = (
  data: CreateAppointmentSelfCheckInPayload
) =>
  axios.post<CreateAppointmentSelfCheckInResDTO>(
    HomeUrlConstants.CREATE_APPOINTMENT_SELF_CHECK_IN,
    {
      ...data,
    },
    HeaderConfig()
  );

export const GetListOfRelatedPatients = (
  phoneNumber: string,
  isdCode: string,
  recaptchaToken?: string
) => {
  return axios.post(
    HomeUrlConstants.GET_RELATED_PATIENT_LIST,
    { phoneNumber, isdCode },
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: recaptchaToken,
      },
    }
  );
};
