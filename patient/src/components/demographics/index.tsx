import dayjs from "dayjs";
import { useEffect, useState } from "react";

import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { isMaskedDOB, nameFieldValidator, normalizeWhitespace } from "@root/host/src/utils/common.utils";
import { getAgeFromBirthDate } from "@/utils/getAge";
import { DATE_TIME_FORMAT_WITHOUT_TIMEZONE } from "@/constants/patientDemographics.constants";
import {
  COUNTRY_LIST,
  STATE_LIST,
  SNACKBAR_COLOR_TYPE,
  ISD_CODE,
} from "@root/host/src/constants/common.constants";
import {
  getPatient,
  savePatientInformation,
  savePatientAddress,
} from "@/service/demographics.service";
import {
  PatientAddressValuesType,
  PatientInformationValuesType,
  PatientType,
  ZipCodeDetails,
  ShowVerificationModalType,
} from "@/types/demographics.types";

import Address from "./address";
import PatientInformation from "./information";
import styles from "./Demographics.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

export const getPatientInformation = async (
  patientId: string,
  setPatient: React.Dispatch<React.SetStateAction<PatientType | undefined>>,
  showSnackBar: (text: string, type: AlertColor) => void
) => {
  if(!patientId || isNaN(parseInt(patientId))) return;
  getPatient(parseInt(patientId))
    .then((response) => {
      setPatient(response?.data?.Result);
    })
    .catch((error) => {
      showSnackBar(
        error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    });
};

function Demographics({ patientId }: { patientId: string }) {
  const [
    updateAddress,
    updatePatient
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.DEMOGRAPHICS,
    })
  ) as boolean[];
  const [isMaskedDob, setIsMaskedDob] = useState(false);
  const [isMaskedZip, setIsMaskedZip] = useState(false);

  const [patient, setPatient] = useState<PatientType>();
  const [billShippingAddress, setBillShippingAddress] = useState(false);
  const [zipCodeDetails, setZipCodeDetails] = useState<ZipCodeDetails>({});
  const [storeId, setStoreId] = useState<string | null>(null);
  const [showVerificationModal, setShowVerificationModal] =
    useState<boolean>(false);
  const [isVerificationNeeded, setIsVerificationNeeded] =
    useState<ShowVerificationModalType>({
      mobile: false,
      email: false,
    });
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  useEffect(() => {
    patientId && getPatientInformation(patientId, setPatient, showSnackBar);
  }, [patientId]);

  const patientInformationValues = {
    firstName: patient?.FirstName || "",
    lastName: patient?.LastName || "",
    primaryIsdCode: patient?.PrimaryPhoneNo?.IsdCode || ISD_CODE,
    primaryPhoneNumber: patient?.PrimaryPhoneNo?.PhoneNumber || "",
    gender: patient?.GenderCode || "",
    age: getAgeFromBirthDate(patient?.Dob || "") || 0,
    language: patient?.PreferredLanguageCode || "en-US",
    dob: patient?.Dob ? dayjs(patient?.Dob) : null,
    email: patient?.Email || "",
    isEmailValid: patient?.IsEmailValid,
    secondaryIsdCode: patient?.SecondaryPhoneNo?.IsdCode || ISD_CODE,
    secondaryPhoneNumber: patient?.SecondaryPhoneNo?.PhoneNumber || "",
  };

  const cityName =
    zipCodeDetails?.shippingAddress?.AddressCityZip?.CitiesNameList?.length ===
    1
      ? zipCodeDetails?.shippingAddress?.AddressCityZip?.CitiesNameList[0]
      : "";

  const patientAddressValues = {
    shippingAddress: {
      addressLine1: patient?.ShippingAddress?.AddressLine1 || "",
      addressLine2: patient?.ShippingAddress?.AddressLine2 || "",
      city: patient?.ShippingAddress?.City || cityName || "",
      country:
        patient?.ShippingAddress?.Country ||
        zipCodeDetails?.shippingAddress?.CountryName ||
        "",
      county:
        patient?.ShippingAddress?.County ||
        zipCodeDetails?.shippingAddress?.CountyName ||
        "",
      isValid: patient?.ShippingAddress?.IsValid || false,
      isVerified: patient?.ShippingAddress?.IsVerified || false,
      state:
        patient?.ShippingAddress?.State ||
        zipCodeDetails?.shippingAddress?.StateName ||
        "",
      zipCode: patient?.ShippingAddress?.ZipCode || patient?.ZipCode || "",
    },
    billingAddress: {
      addressLine1: patient?.BillingAddress?.AddressLine1 || "",
      addressLine2: patient?.BillingAddress?.AddressLine2 || "",
      city: patient?.BillingAddress?.City || "",
      country: patient?.BillingAddress?.Country || "",
      county: patient?.BillingAddress?.County || "",
      isValid: patient?.BillingAddress?.IsValid || false,
      isVerified: patient?.BillingAddress?.IsVerified || false,
      state: patient?.BillingAddress?.State || "",
      zipCode: patient?.BillingAddress?.ZipCode || "",
    },
  };

  const onUpdateInformation = async (values: PatientInformationValuesType) => {
    const updateStoreId = parseInt(
      storeId ||
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
    );
    const payload = {
      id: patient?.Id.toString() || "",
      firstName: nameFieldValidator(values?.firstName || "") || "",
      lastName: nameFieldValidator(values?.lastName || "") || "",
      dob: dayjs(values?.dob).format(DATE_TIME_FORMAT_WITHOUT_TIMEZONE) || "",
      genderCode: (values?.gender !== "select" ? values?.gender : "") || "",
      email: values?.email || "",
      primaryPhoneNo: {
        isdCode: values?.primaryIsdCode || "",
        phoneNumber: values?.primaryPhoneNumber || "",
      },
      secondaryPhoneNo: values?.secondaryPhoneNumber
        ? {
            isdCode: values?.secondaryIsdCode || "",
            phoneNumber: values?.secondaryPhoneNumber || "",
          }
        : null,
      preferredLanguageCode:
        (values?.language !== "select" ? values?.language : "") || "",
      storeId: updateStoreId,
    };

    savePatientInformation(payload)
      .then((response) => {
        if (response?.status === 200) {
          if (
            response?.data?.Result?.IsEmailOtpGenerated ||
            response?.data?.Result?.IsPhoneOtpGenerated
          ) {
            setShowVerificationModal(true);
            setIsVerificationNeeded({
              email: response?.data?.Result?.IsEmailOtpGenerated,
              mobile: response?.data?.Result?.IsPhoneOtpGenerated,
            });
          }

          getPatientInformation(patientId, setPatient, showSnackBar);
          !response?.data?.Result?.IsOnlyPhoneOrEmailUpdated &&
            showSnackBar(
              response?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const onUpdateAddress = (
    values: PatientAddressValuesType,
    suffix: string
  ) => {
    let payload: any = {};
    const updateStoreId = parseInt(
      storeId ||
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
    );
    if (suffix === "shipping") {
      payload = {
        id: patient?.ShippingAddress?.Id,
        patientId: patient?.Id,
        addressType: suffix,
        addressLine1: normalizeWhitespace(values?.shippingAddress?.addressLine1),
        addressLine2: normalizeWhitespace(values?.shippingAddress?.addressLine2),
        zipCode: values?.shippingAddress?.zipCode,
        stateCode: zipCodeDetails?.shippingAddress?.StateId
          ? STATE_LIST[zipCodeDetails.shippingAddress.StateId]
          : "",
        countryCode: zipCodeDetails?.shippingAddress?.CountryId
          ? COUNTRY_LIST[zipCodeDetails.shippingAddress.CountryId]
          : "",
        city: values?.shippingAddress?.city,
        county: values?.shippingAddress?.county,
        storeId: updateStoreId,
      };
    } else if (billShippingAddress) {
      payload = {
        id: patient?.BillingAddress?.Id,
        patientId: patient?.Id,
        addressType: suffix,
        addressLine1: normalizeWhitespace(values?.shippingAddress?.addressLine1),
        addressLine2: normalizeWhitespace(values?.shippingAddress?.addressLine2),
        zipCode: values?.shippingAddress?.zipCode,
        stateCode: zipCodeDetails?.shippingAddress?.StateId
          ? STATE_LIST[zipCodeDetails.shippingAddress.StateId]
          : "",
        countryCode: zipCodeDetails?.shippingAddress?.CountryId
          ? COUNTRY_LIST[zipCodeDetails.shippingAddress.CountryId]
          : "",
        city: values?.shippingAddress?.city,
        county: values?.shippingAddress?.county,
        storeId: updateStoreId,
      };
    } else {
      payload = {
        id: patient?.BillingAddress?.Id,
        patientId: patient?.Id,
        addressType: suffix,
        addressLine1: normalizeWhitespace(values?.billingAddress?.addressLine1),
        addressLine2: normalizeWhitespace(values?.billingAddress?.addressLine2),
        zipCode: values?.billingAddress?.zipCode,
        stateCode: zipCodeDetails?.billingAddress?.StateId
          ? STATE_LIST[zipCodeDetails.billingAddress.StateId]
          : "",
        countryCode: zipCodeDetails?.billingAddress?.StateId
          ? COUNTRY_LIST[zipCodeDetails.billingAddress.CountryId]
          : "",
        city: values?.billingAddress?.city,
        county: values?.billingAddress?.county,
        storeId: updateStoreId,
      };
    }

    savePatientAddress(payload)
      .then((response) => {
        if (response?.status === 200) {
          getPatientInformation(patientId, setPatient, showSnackBar);
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
   if(patient) {
    setIsMaskedDob(isMaskedDOB(patient?.Dob));
    setIsMaskedZip(patient?.ZipCode?.includes('*') 
    || patient?.ShippingAddress?.ZipCode?.includes('*') 
    || patient?.ShippingAddress?.ZipCode?.includes('*'))
   }
  }, [patient])

  return (
    <div className={styles.container}>
      <PatientInformation
        defaultValues={patientInformationValues}
        onSubmit={onUpdateInformation}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={showVerificationModal}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        setIsVerificationNeeded={setIsVerificationNeeded}
        setPatient={setPatient}
        patientId={patient?.Id}
        getPatientInformation={getPatientInformation}
        updatePatient={updatePatient}
        maskedDob={isMaskedDob}
      />
      <Address
        defaultValues={patientAddressValues}
        onSubmit={onUpdateAddress}
        zipCodeDetails={zipCodeDetails}
        setZipCodeDetails={setZipCodeDetails}
        billShippingAddress={billShippingAddress}
        patientId={patient?.Id}
        setBillShippingAddress={setBillShippingAddress}
        updateAddress={updateAddress}
        maskedZip={isMaskedZip}
      />
    </div>
  );
}

export default Demographics;
