import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { AppintmentsUrlConstants } from "../constants/appointments.url.constants";
import {
  GetAppointDaySummaryResponseDTO,
  GetPendingRescheduleResponseDTO,
  PatientCheckInResponseDTO,
  GetAllAppointmentsForDateResponseDTO,
  GetAppointementStatuesDTO,
  SchedulerGetAllAppointmentStatusManualDTO,
  ChangeAppointmentStatusResponseDTO,
  GetAppointmentHistoryResponseDTO,
  AppoitmentTypeAsPerLaneResponseDTO,
  CreateReservationBodyDataDTO,
  CreateReservationResponseDTO,
  DeleteReservationResponseDTO,
  CreateAppointmentBodyDataDTO,
  CreateAppointmentResponseDataDTO,
  GetappointmentByIdResponseDTO,
  GetAllAppointementStatusResponseDTO,
  GetAllExamtypeResponseDTO,
  GetNotesWithDocInfoResponseDTO,
  SendEmailConfirmationResponseDTO,
  GetStoresByStoreNumberResponseDTO,
  GetStoreDetailsByStorIdResponseDTO,
  GetPatientAppointmentsResponseDTO,
  GetDoctorsAvailbilityReqDTO,
  GetDoctorsAvailbilityResDTO,
} from "../types/appointmentsService.types";
import { TableQueryParamsDTO } from "../../../host/src/types/TableFilter.types";

const getAppointmentDaySummary = (storeId: number, date: string) => {
  const url = AppintmentsUrlConstants.GET_APPOINTMENT_DAY_SUMMARY_URL.replace(
    "{0}",
    `${storeId}`
  ).replace("{1}", date);
  return axios.get<GetAppointDaySummaryResponseDTO>(url, HeaderConfig());
};

const getPatientCheckInGrid = (
  storeId: number,
  params: TableQueryParamsDTO
) => {
  const url = AppintmentsUrlConstants.GET_PATIENT_CHECKIN_GRID.replace(
    "{0}",
    `${storeId}`
  );
  return axios.get<PatientCheckInResponseDTO>(url, {
    params: { ...params },
    ...HeaderConfig(),
  });
};

const getPendingRescheduleGrid = (
  storeId: number,
  params: TableQueryParamsDTO
) => {
  const url = AppintmentsUrlConstants.GET_PENDING_RESCHEDULE_GRID.replace(
    "{0}",
    `${storeId}`
  );
  return axios.get<GetPendingRescheduleResponseDTO>(url, {
    params: { ...params },
    ...HeaderConfig(),
  });
};

const getAllAppointmentsForDate = (storeId: number, date: string) => {
  const url = AppintmentsUrlConstants.GET_ALL_APPOINTMENTS_BY_DATE.replace(
    "{0}",
    `${storeId}`
  ).replace("{1}", date);
  return axios.get<GetAllAppointmentsForDateResponseDTO>(url, HeaderConfig());
};

const updateAppointmentStatus = (
  appointmentId: number,
  appointmentStatusId: number
) => {
  const url = AppintmentsUrlConstants.CHANGE_APPOINTMENT_STATUS.replace(
    "{0}",
    `${appointmentId}`
  ).replace("{1}", `${appointmentStatusId}`);
  return axios.put<ChangeAppointmentStatusResponseDTO>(url, {}, HeaderConfig());
};

const getAppointmentStatuses = () => {
  const url = AppintmentsUrlConstants.GET_APPOINTMENT_STATUS_LIST;
  return axios.get<GetAppointementStatuesDTO>(url, HeaderConfig());
};

const getAppointmentStatusesManual = () => {
  const url = AppintmentsUrlConstants.GET_APPOINTMENT_STATUSES_MANUAL;
  return axios.get<SchedulerGetAllAppointmentStatusManualDTO>(
    url,
    HeaderConfig()
  );
};

const getAppointmentHistory = async (
  appointmentId: number,
  params: TableQueryParamsDTO
) =>
  await axios.get<GetAppointmentHistoryResponseDTO>(
    AppintmentsUrlConstants.GET_APPOINTMENT_HISTORY.replace(
      "{0}",
      appointmentId.toString()
    ),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

// create reservation;
const createReservation = async (data: CreateReservationBodyDataDTO) => {
  const url = AppintmentsUrlConstants.CREATE_APPOINTMENT_RESERVATION;
  return axios.post<CreateReservationResponseDTO>(url, data, HeaderConfig());
};
// delete reeservation;

const deleteReservation = async (reservationId: string) => {
  const url = AppintmentsUrlConstants.DELETE_APPOINTMENT_RESERVATION.replace(
    "{0}",
    `${reservationId}`
  );
  return axios.delete<DeleteReservationResponseDTO>(url, HeaderConfig());
};

// getAppointmentsTypesByLane
const geAlltAppointmentTypesByLane = async (laneId: string) => {
  const url =
    AppintmentsUrlConstants.GET_ALL_APPOINTMENT_TYPES_AS_PER_LANE_TYPE.replace(
      "{0}",
      laneId
    );
  return axios.get<AppoitmentTypeAsPerLaneResponseDTO>(url, HeaderConfig());
};

// Create appointments
const createAppointment = async (data: CreateAppointmentBodyDataDTO) => {
  const url = AppintmentsUrlConstants.CREATE_POS_APPOINTMENT;
  return axios.post<CreateAppointmentResponseDataDTO>(
    url,
    data,
    HeaderConfig()
  );
};

const getAppointmentById = async (appointmentId: string) => {
  const url = AppintmentsUrlConstants.GET_APPOINTMENT_BY_ID.replace(
    "{0}",
    appointmentId
  );
  return axios.get<GetappointmentByIdResponseDTO>(url, HeaderConfig());
};

const editAppointment = async (
  appointmentId: string,
  data: CreateAppointmentBodyDataDTO
) => {
  const url = AppintmentsUrlConstants.EDIT_APPOINTMENT.replace(
    "{0}",
    appointmentId
  );
  return axios.put<any>(url, data, HeaderConfig());
};

const getNotesWithDocInfo = async (storeId: string, date: string) => {
  const url = AppintmentsUrlConstants.GET_NOTES_WITH_DOCTORS_INFO.replace(
    "{0}",
    storeId
  ).replace("{1}", date);
  return axios.get<GetNotesWithDocInfoResponseDTO>(url, HeaderConfig());
};

const getAllAppointmentStatus = async () => {
  const url = AppintmentsUrlConstants.GET_ALL_APPOINTMENT_STATUS;
  return axios.get<GetAllAppointementStatusResponseDTO>(url, HeaderConfig());
};

const getAllExamTypes = async () => {
  const url = AppintmentsUrlConstants.GET_ALL_EXAM_TYPES;
  return axios.get<GetAllExamtypeResponseDTO>(url, HeaderConfig());
};

const sendEmailConfirmation = async (appointmentId: number) => {
  const url = AppintmentsUrlConstants.SEND_EMAIL_CONFIRMATION.replace(
    "{0}",
    String(appointmentId)
  );
  return axios.post<SendEmailConfirmationResponseDTO>(url, {}, HeaderConfig());
};

const GetUserStoreDetails = (storeId: string, date: string) =>
  axios.get<GetStoreDetailsByStorIdResponseDTO>(
    AppintmentsUrlConstants.STORE_LOCATOR_STORE_ID.replace(
      "{0}",
      storeId
    ).replace("{1}", date),
    HeaderConfig()
  );

const GeStoresByStoreNumber = (storeNumber: string) =>
  axios.get<GetStoresByStoreNumberResponseDTO>(
    AppintmentsUrlConstants.GET_STORE_BY_STORE_NUMBER.replace(
      "{0}",
      storeNumber
    ),
    HeaderConfig()
  );

const GetPatientAppointments = (patientId: string, date: string) =>
  axios.get<GetPatientAppointmentsResponseDTO>(
    AppintmentsUrlConstants.GET_PATIENT_APPOINTMENTS_BY_DATE.replace(
      "{0}",
      patientId
    ).replace("{1}", date),
    HeaderConfig()
  );

const GetDoctorsAvailbilityDaysInMonth = (
  data: GetDoctorsAvailbilityReqDTO,
  controller: AbortController
) => {
  return axios.post<GetDoctorsAvailbilityResDTO>(
    AppintmentsUrlConstants.GET_DOCTORS_AVAILABILITY_BY_DATE,
    data,
    {
      ...HeaderConfig(),
      signal: controller.signal,
    }
  );
};

export {
  getAppointmentDaySummary,
  getPatientCheckInGrid,
  getPendingRescheduleGrid,
  getAllAppointmentsForDate,
  getAppointmentStatusesManual,
  updateAppointmentStatus,
  getAppointmentHistory,
  createAppointment,
  createReservation,
  geAlltAppointmentTypesByLane,
  deleteReservation,
  getAppointmentById,
  editAppointment,
  getAllAppointmentStatus,
  getAllExamTypes,
  getNotesWithDocInfo,
  sendEmailConfirmation,
  GetUserStoreDetails,
  GeStoresByStoreNumber,
  GetPatientAppointments,
  GetDoctorsAvailbilityDaysInMonth,
};
