import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";

export const getAllAppointments = async (
  patientId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_APPOINTMENTS.replace("{0}", patientId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getAppointmentHistory = async (
  appointmentId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_APPOINTMENT_HISTORY.replace(
      "{0}",
      appointmentId.toString()
    ),
    {
      params: params,
      ...HeaderConfig(),
    }
  );
