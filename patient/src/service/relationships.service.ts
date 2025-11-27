import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";
import {
  AddRelationshipPayloadType,
  UpdateRelationshipPayloadType,
  unlinkPatientRelationshipPayloadType,
} from "@/types/Patient.types";

export const getPatientRelationships = async (
  patientId: string,
  params: GetQueryParamsType,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_RELATIONSHIPS.replace("{0}", patientId),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const unlinkPatientRelationship = async (
  data: unlinkPatientRelationshipPayloadType
) =>
  await axios.put(
    PatientUrlConstants.UNLINK_PATIENT_RELATIONSHIP,
    data,
    HeaderConfig()
  );

export const validateUnlinkRelationship = async (
  data: unlinkPatientRelationshipPayloadType
) =>
  await axios.post(
    PatientUrlConstants.VALIDATE_UNLINK_PATIENT_RELATIONSHIP,
    data,
    HeaderConfig()
  );

export const getBasicPatientSearch = async (searchTerm: string) =>
  await axios.get(
    PatientUrlConstants.BASIC_SEARCH.replace("{0}", searchTerm),
    HeaderConfig()
  );

export const addRelationship = async (data: AddRelationshipPayloadType) =>
  await axios.post(PatientUrlConstants.ADD_RELATIONSHIP, data, HeaderConfig());

export const patientRelationshipSendOtp = async (
  data: unlinkPatientRelationshipPayloadType
) =>
  await axios.post(
    PatientUrlConstants.PATIENT_RELATIONSHIP_SEND_OTP,
    data,
    HeaderConfig()
  );

export const patientRelationshipValidateOtp = async (
  data: unlinkPatientRelationshipPayloadType
) =>
  await axios.post(
    PatientUrlConstants.PATIENT_RELATIONSHIP_VALIDATE_OTP,
    data,
    HeaderConfig()
  );

export const getPatientRelationshipsById = async (
  patientId: number,
  relationshipId: number
) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_RELATIONSHIP_BY_ID.replace(
      "{0}",
      patientId.toString()
    ).replace("{1}", relationshipId.toString()),
    HeaderConfig()
  );

export const updatePatientRelationship = async (
  data: UpdateRelationshipPayloadType
) =>
  await axios.put(
    PatientUrlConstants.UPDATE_PATIENT_RELATIONSHIP,
    data,
    HeaderConfig()
  );

export const validateOtpUpdateRelationshipConsent = async (
  data: unlinkPatientRelationshipPayloadType
) =>
  await axios.post(
    PatientUrlConstants.VALIDATE_OTP_UPDATE_RELATIONSHIP_CONSENT,
    data,
    HeaderConfig()
  );
