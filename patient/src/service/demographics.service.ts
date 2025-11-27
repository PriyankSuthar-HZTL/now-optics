import axios from "axios";

import { HeaderConfig } from '@root/host/src/config/headerConfig';
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import {
  PatientInformationPayloadType,
  PatientAddressPayload,
  OtpVerificationPayload,
  ResendOtpPayload,
} from "@/types/demographics.types";

export const getPatient = async (patientId: number) =>
  await axios.get(PatientUrlConstants.GET_PATIENT.replace("{0}", patientId.toString()), HeaderConfig());

export const savePatientInformation = async (payload: PatientInformationPayloadType) =>
  await axios.put(PatientUrlConstants.SAVE_PATIENT_INFORMATION, payload, HeaderConfig());

export const savePatientAddress = async (payload: PatientAddressPayload) =>
  await axios.post(PatientUrlConstants.SAVE_PATIENT_ADDRESS, payload, HeaderConfig());

export const getAddressByZipCode = async (zipCode: string) =>
  await axios.get(`${PatientUrlConstants.GET_ADDRESS_BY_ZIP}?postalCode=${zipCode}`, HeaderConfig());

export const validateOtpByEmailOrMobile = async (payload: OtpVerificationPayload) =>
  await axios.post(PatientUrlConstants.VERIFY_OTP, payload, HeaderConfig());

export const resendOtpOnEmailOrMobile = async (payload: ResendOtpPayload) =>
  await axios.post(PatientUrlConstants.RESEND_OTP, payload, HeaderConfig());