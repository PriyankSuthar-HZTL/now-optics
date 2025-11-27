import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "../constants/patient.url.constants";
import { GetQueryParamsType } from "../types/common.types";
import { EmailPrescriptionPayloadType } from "../types/rx.types";
import { AddPrescriptionDTO } from "../types/MyAccount.types";
import { skipRxForPatientConfigCode } from "../constants/patientRx.constants";

export const getAllPrescriptions = async (
  patientId: string,
  isSpectacleRx: boolean,
  showValid: boolean,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_PRESCRIPTIONS.replace("{0}", patientId)
      .replace("{1}", isSpectacleRx.toString())
      .replace("{2}", showValid.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const deletePrescription = async (prescriptionId: number) =>
  await axios.delete(
    PatientUrlConstants.DELETE_PRESCRIPTIONS.replace(
      "{0}",
      prescriptionId.toString()
    ),
    HeaderConfig()
  );

export const emailPrescription = async (
  payload: EmailPrescriptionPayloadType
) => await axios.post(PatientUrlConstants.EMAIL_RX, payload, HeaderConfig());

export const getPrescriptionById = async (prescriptionId: number) =>
  await axios.get(
    PatientUrlConstants.GET_PRESCRIPTIONS_BY_ID.replace(
      "{0}",
      prescriptionId.toString()
    ),
    HeaderConfig()
  );

export const addPatientPrescription = async (data: AddPrescriptionDTO) =>
  await axios.post(PatientUrlConstants.ADD_PRESCRIPTION, data, HeaderConfig());

export const updatePatientPrescription = async (data: AddPrescriptionDTO) =>
  await axios.put(
    PatientUrlConstants.UPDATE_PRESCRIPTION,
    data,
    HeaderConfig()
  );

export const AddPatientRxPaperCapture = async (data: any, patientId: string) =>
  await axios.post(
    PatientUrlConstants.ADD_PATIENT_RX_PAPER_CAPTURE.replace("{0}", patientId),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        "Content-Type": "multipart/form-data",
      },
    }
  );

export const getAllBrandList = async () =>
  await axios.get(PatientUrlConstants.GET_ALL_BRAND_LIST, HeaderConfig());

export const getRxRangeBasedOnBrandIdItemNumber = async (
  itemNumber: string,
  colorId: number,
  type: string,
  brandId: number
) =>
  await axios.get(
    PatientUrlConstants.GET_RX_RANGE_BASED_ON_BRANDID_ITEMNUMBER.replace(
      "{0}",
      itemNumber ? itemNumber : "null"
    )
      .replace("{1}", colorId ? colorId.toString() : "null")
      .replace("{2}", type ? type : "null")
      .replace("{3}", brandId.toString()),
    HeaderConfig()
  );

export const getPatientListFromCongifForRxPaperCaptureMandtory = async () =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_LIST_CONFIG_FOR_PAPER_CAPTURE_REQUIRED.replace(
      "{0}",
      skipRxForPatientConfigCode
    ),
    HeaderConfig()
  );
