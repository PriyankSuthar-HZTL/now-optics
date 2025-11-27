import axios from "axios";
import { PatientUrlConstants } from "../constants/patient.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import {
  AddPrescriptionDTO,
  CommunicationPeferencesDTO,
  GetMyAccountAppointmentsParamsDTO,
  SaveAddressDTO,
  myAccountReorderDTO,
  updateProfileDataDTO,
} from "../types/MyAccount.types";
import {
  OtpVerificationPayload,
  ResendOtpPayload,
} from "../types/demographics.types";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const getMyAccountProfileData = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_PROFILE.replace("{0}", patientId),
    HeaderConfig()
  );
export const getMyAccountRealtionship = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_PATIENT_RELATIONSHIPS.replace(
      "{0}",
      patientId
    ),
    HeaderConfig()
  );

export const getMyAccountProfilePicture = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_PROFILE_PICTURE.replace("{0}", patientId),
    HeaderConfig()
  );

export const getMyAccountCommunicationPreferences = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACOOUNT_COMMUNICATION_PREFERENCES.replace(
      "{0}",
      patientId
    ),
    HeaderConfig()
  );

export const deleteMyAccountProfilePicture = async (
  patientId: string,
  captcha?: string | null
) =>
  await axios.delete(
    PatientUrlConstants.DELETE_PROFILE_PICTURE.replace("{0}", patientId),
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );

export const updateMyAccountProfilePicture = async (
  patientId: string,
  data: any,
  gRecaptchaToken?: string | null
) =>
  await axios.post(
    PatientUrlConstants.UPDATE_PROFILE_PICTURE.replace("{0}", patientId),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        "Content-Type": "multipart/form-data",
        recaptchaToken: gRecaptchaToken,
      },
    }
  );

export const getMyAccountAppointments = async (
  patientId: string,
  params: GetMyAccountAppointmentsParamsDTO,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_APPOINTMENTS.replace("{0}", patientId),
    { params: { ...params, filters }, ...HeaderConfig() }
  );

export const cancelMyAccountAppointment = async (
  appointmentId: string,
  gRecaptchaToken?: string | null
) =>
  await axios.put(
    PatientUrlConstants.CANCEL_MY_ACCOUNT_APPOINTMENT.replace(
      "{0}",
      appointmentId
    ),
    {},
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );

export const updateMyAccountProfile = async (
  data: updateProfileDataDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.put(PatientUrlConstants.UPDATE_MY_ACCOUNT_PROFILE, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const saveUpdateMyAccountAddress = async (
  data: SaveAddressDTO[],
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.SAVE_UPDATE_MY_ACCOUNT_ADDRESS, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const myAccountVerifyOTP = async (
  data: OtpVerificationPayload,
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.MY_ACCOUNT_VERIFY_OTP, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const myAccountResendOTP = async (
  data: ResendOtpPayload,
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.MY_ACCOUNT_RESEND_OTP, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const getMyAccountFavorites = async (
  patientId: string,
  params: any,
  storeId: string
) =>
  await axios.get(
    PatientUrlConstants.MY_ACCOUNT_FAVORITES.replace("{0}", patientId).replace(
      "{1}",
      storeId
    ),
    { params: params, ...HeaderConfig() }
  );
export const getMyAccountOrderHistory = async (
  patientId: string,
  params: any,
  filters: string
) =>
  await axios.get(
    PatientUrlConstants.MY_ACCOUNT_ORDER_HISTORY.replace("{0}", patientId),
    { params: { ...params, filters }, ...HeaderConfig() }
  );

export const getMyAccountPrescriptions = async (
  patientId: string,
  params: any,
  filters: string,
  token?: string
) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_PRESCRIPTIONS.replace("{0}", patientId),
    {
      params: { ...params, filters },
      headers: {
        ...HeaderConfig().headers,
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    }
  );

export const updateMyAccountCommunicationPreferences = async (
  patientId: string,
  data: CommunicationPeferencesDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.put(
    PatientUrlConstants.UPDATE_MY_ACCOUNT_COMMUNICATION_PREFERENCES.replace(
      "{0}",
      patientId
    ),
    data,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );

export const deleteMyAccountPrescription = async (
  prescriptionId: string,
  captcha?: string | null
) =>
  await axios.delete(
    PatientUrlConstants.DELETE_MY_ACCOUNT_PRESCRIPTION.replace(
      "{0}",
      prescriptionId
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captcha,
      },
    }
  );

export const viewMyAccountPrescription = async (prescriptionId: string) =>
  await axios.get(
    PatientUrlConstants.VIEW_MY_ACCOUNT_PRESCRIPTION.replace(
      "{0}",
      prescriptionId
    ),

    HeaderConfig()
  );

export const deleteMyAccountFavorite = async (
  productVariantNumber: string,
  patientId: string,
  captcha?: string | null,
  isMasterProductId?: boolean
) =>
  await axios.delete(
    PatientUrlConstants.DELETE_MY_ACCOUNT_FAVORITE.replace(
      "{0}",
      productVariantNumber
    ),
    {
      headers: {
        ...HeaderConfig().headers,
        patientId: patientId,
        recaptchaToken: captcha,
      },
      params: { isMasterProductId: isMasterProductId },
    }
  );

export const getOrderReceiptDetails = async (orderGroupId: string) =>
  await axios.get(
    PatientUrlConstants.GET_ORDER_RECEIPT.replace("{0}", orderGroupId),
    HeaderConfig()
  );
export const getRxSelectConfig = async () =>
  await axios.get(PatientUrlConstants.GET_RX_OPTIONS, HeaderConfig());

export const getBaseCurveOptions = async (params: {
  keyword: string;
  sphere: string;
  cylinder: string;
  Axis: string;
  AddPower: string;
}) =>
  await axios.get(PatientUrlConstants.GET_BASE_CURVE_OPTIONS, {
    params: params,
    ...HeaderConfig(),
  });

export const addMyAccountPrescription = async (
  data: AddPrescriptionDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.ADD_MY_ACCOUNT_PRESCRIPTION, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const updateMyAccountPrescriptionData = async (
  data: AddPrescriptionDTO,
  gRecaptchaToken?: string | null
) =>
  await axios.put(PatientUrlConstants.ADD_MY_ACCOUNT_PRESCRIPTION, data, {
    headers: {
      ...HeaderConfig().headers,
      recaptchaToken: gRecaptchaToken,
    },
  });

export const getMyAccountExaminationSummary = async (
  patientId: string,
  params: any
) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_EXAMINATION_SUMMARY.replace(
      "{0}",
      patientId
    ),
    { params: params, ...HeaderConfig() }
  );

export const getMyAccountExaminationSummaryPDF = async (
  paperCaptureId: string
) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_EXAMINATION_SUMMARY_PDF.replace(
      "{0}",
      paperCaptureId
    ),
    HeaderConfig()
  );

export const AddRxPaperCapture = async (
  data: any,
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.ADD_PRESCRIPTION_PAPER_CAPTURE, data, {
    headers: {
      ...HeaderConfig().headers,
      "Content-Type": "multipart/form-data",
      recaptchaToken: gRecaptchaToken,
    },
  });

export const getMyAccountLoyaltyClubDetails = async (patientId: string) =>
  await axios.get(
    PatientUrlConstants.GET_MY_ACCOUNT_LOYALTY_CLUB_DETAILS.replace(
      "{0}",
      patientId
    ),
    HeaderConfig()
  );

export const getPastRedeemedFrameClubDetails = async (
  patientId: string,
  params: any
) =>
  await axios.get(
    PatientUrlConstants.GET_PAST_REDEEMED_FRAME_CLUB_DETAILS.replace(
      "{0}",
      patientId
    ),
    { params: params, ...HeaderConfig() }
  );

export const getPastRedeemedContactClubDetails = async (
  patientId: string,
  params: any
) =>
  await axios.get(
    PatientUrlConstants.GET_PAST_REDEEMED_CONTACT_CLUB_DETAILS.replace(
      "{0}",
      patientId
    ),
    { params: params, ...HeaderConfig() }
  );

export const getPrescriptionByIdCustomer = async (prescriptionId: number) =>
  await axios.get(
    PatientUrlConstants.GET_CUSTOMER_PRESCRIPTIONS_BY_ID.replace(
      "{0}",
      prescriptionId.toString()
    ),
    HeaderConfig()
  );

export const repeatMyAccountOrder = async (
  payload: myAccountReorderDTO,
  gRecaptchaToken?: string | null
) => {
  return await axios.post(
    PatientUrlConstants.REPEAT_MY_ACCOUNT_ORDER,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );
};

export const unlinkPatientRelationShip = async (
  payload: {
    patientId: number;
    relatedToPatient: number;
    storeId: number;
  },
  gRecaptchaToken?: string | null
) =>
  await axios.put(
    PatientUrlConstants.UNLINK_MY_ACCOUNT_PATIENT_RELATIONSHIP,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: gRecaptchaToken,
      },
    }
  );

export const getMyAccountEyeWearProtectionPlan = async (
  patientId: string,
  params?: any
) =>
  await axios.get(PatientUrlConstants.GET_MY_ACCOUNT_EYEWEAR_PROTECTION_PLAN, {
    params: params,
    headers: {
      patientId: patientId,
      ...HeaderConfig().headers,
    },
  });

export const getPatientOverviewEyeWearProtectionPlan = async (
  patientId: string,
  params?: any
) =>
  await axios.get(
    PatientUrlConstants.GET_PATIENT_EYEWEAR_PROTECTION_PLAN.replace(
      "{0}",
      patientId
    ),
    { params: params, ...HeaderConfig() }
  );

export const getDoctorConsultationNotesGrid = async (
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(PatientUrlConstants.GET_DOCTOR_CONSULTATION_PATIENT_NOTES, {
    params: {
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const saveGuestRxPaperCapture = async (
  data: any,
  gRecaptchaToken?: string | null
) =>
  await axios.post(PatientUrlConstants.SAVE_GUEST_RX_PAPER_CAPTURE, data, {
    headers: {
      ...HeaderConfig().headers,
      "Content-Type": "multipart/form-data",
      recaptchaToken: gRecaptchaToken,
    },
  });
