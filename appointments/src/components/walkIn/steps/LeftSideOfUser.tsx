import { useRouter } from "next/router";
import React, { FC, useEffect, useState } from "react";
import { AlertColor } from "@mui/material";
import {
  BookEyeExamUserDetailsStepProps,
  CountryCode,
  CreateAppointmentSelfCheckInPayload,
  CreateSelfCheckInReservationPayload,
  Gender,
  NewPatientDTO,
  PatientResponseDTO,
  PatientSearchDTO,
  PatientSearchError,
  PatientSearchErrorCode,
  ReservationFormFull,
  ReservationFormPartial,
  RelatedPatient,
  RelationshipPayload,
} from "@/types/bookEyeExamSteps.types";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";

import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import ReservationForm from "./UserExamForms/ReservationForm";
import NewUserForm from "./UserExamForms/NewUserForm";
import {
  getAllMasterLookupByType,
  getAllMasterSetupByType,
} from "../../../../../host/src/service/common.service";
import {
  CreateNewPatient,
  createWalkinAppointment,
  createWalkinAppointmentReservation,
  searchPatient,
  GetListOfRelatedPatients,
} from "@/service/storeLocator.service";
import { useSnackBar } from "@/context/SnackbarContext";
import ExistingUserForm from "./UserExamForms/ExistingUserForm";
import dayjs from "dayjs";
import { ChangeAppointmentStatusTabletCheckin } from "@/service/tablet-checkin.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

import DuplicatePhoneModal from "./walk-in-modals/DuplicatePhoneModal";
import RelatedPatientModal from "./walk-in-modals/RelatedPatientModal";
import SelectRelationshipModal from "./walk-in-modals/SelectRelationshipModal";
import NoRelationConfirmation from "./walk-in-modals/NoRelationConfirmation";
import SubmitAppointmentModal from "./walk-in-modals/SubmitModalHandler";

const LeftSideOfUser: FC<BookEyeExamUserDetailsStepProps> = ({
  dob,
  setStepCount,
  setDob,
  phoneNumber,
  setPhoneNumber,
  storeDetails,
  appointmentType,
  selectedDate,
  selectedCountryCode,
  setSelectedCountryCode,
  setExistingPatient,
  existingPatient,
  walkInSlotDetails,
}) => {
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [formStep, setFormStep] = useState<number>(0);
  const [genders, setGenders] = useState<Gender[]>([]);
  const [countryCode, setCountryCode] = useState<CountryCode[]>([]);
  const [openSubmitModal, setOpenSubmitModal] = useState(false);
  const [multiplePatient, setMultiplePatient] = useState(false);
  const [bookedWalkinId, setBookedWalkinId] = useState<number | null>(null);
  const [arrivedStatusId, setArrivedStatusId] = useState<number | null>(null);
  const [showDuplicatePhoneAlert, setShowDuplicatePhoneAlert] =
    useState<boolean>(false);

  const [relatedPatient, setRelatedPatient] = useState<RelatedPatient[]>([]);
  const [showRelatedPatientModel, setShowRelatedPatientModel] = useState(false);
  const [showSelectRelationshipType, setShowSelectRelationshipType] =
    useState(false);
  const [newUserData, setNewUserData] = useState<ReservationFormFull | null>(
    null
  );
  const [selectedRelatedPatient, setSelectedRelatedPatient] =
    useState<RelatedPatient | null>(null);

  const [showNoRelationModal, setShowNoRelationModal] = useState(false);
  const { showSnackBar } = useSnackBar();

  const getGenderList = () => {
    Promise.all([
      getAllMasterLookupByType("Gender"),
      getAllMasterSetupByType("country/countrycode"),
    ])
      .then((response: any[]) => {
        const [gender, countryCode] = response.map((resp) => resp.data);
        setGenders(gender.Result);
        setCountryCode(countryCode.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getGenderList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpen = () => setOpenSubmitModal(true);
  const handleClose = () => {
    setOpenSubmitModal(false);
    setFormStep(0);
  };

  const findPatientDetails = async (userData: ReservationFormPartial) => {
    const patientSearchData: PatientSearchDTO = {
      Phone: {
        PhoneNumber: userData.phoneNumber,
        IsdCode: userData.IsdCode,
      },
      Dob: dob,
      FirstName: userData.firstName || "",
    };
    const captchaToken = await fetchRecaptchaToken("Search_Patient");
    searchPatient(patientSearchData, captchaToken)
      .then((resp) => {
        const patientDetails: PatientResponseDTO = resp.data.Result;
        setExistingPatient(patientDetails);
        setFormStep(2);
        setMultiplePatient(false);
      })
      .catch((error) => {
        const errorResponse: PatientSearchError = error.response?.data?.Error;
        patientSearchErrorAction(errorResponse?.Code, userData);
        if (
          errorResponse?.Code !== "Patient_Demographics_PatientInfoNotFound" &&
          errorResponse?.Code !== "Patient_Demographics_MultipleProfile"
        ) {
          showSnackBar(
            errorResponse?.Message,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  };

  const patientSearchErrorAction = (
    errorCode: PatientSearchErrorCode,
    userData: ReservationFormPartial
  ) => {
    switch (errorCode) {
      case "Patient_Demographics_PatientInfoNotFound":
        setMultiplePatient(false);
        createNewUserHandler(userData);
        break;
      case "Patient_Demographics_MultipleProfile":
        setMultiplePatient(true);
        break;
      default:
        setMultiplePatient(false);
        break;
    }
  };

  const createNewUserHandler = (userData: ReservationFormPartial) => {
    setDob(userData.dob);
    setPhoneNumber(userData.phoneNumber);
    setFormStep(1);
    setSelectedCountryCode(userData.IsdCode);
  };

  const bookAppointment = async (patientId: number) => {
    // reserve the slot &  book appointment.
    if (walkInSlotDetails) {
      const reserveSlotPayload: CreateSelfCheckInReservationPayload = {
        AppointmentDateAndTime: walkInSlotDetails?.SlotStart,
        CreatedByStoreId: storeDetails?.Id,
        StoreExamRoomId: walkInSlotDetails?.StoreExamRoomId,
        PatientId: patientId,
        AppointmentTypeId: appointmentType?.Id,
      };

      const bookAppointmentPayload: CreateAppointmentSelfCheckInPayload = {
        AppointmentDateAndTime: walkInSlotDetails?.SlotStart,
        CreatedByStoreId: storeDetails?.Id,
        StoreExamRoomId: walkInSlotDetails?.StoreExamRoomId,
        PatientId: patientId,
        AppointmentTypeId: appointmentType?.Id,
        ReservationId: -1,
      };

      try {
        // Reserve slot and get the response
        const reserveSlotResponse = await createWalkinAppointmentReservation(
          reserveSlotPayload
        );
        const reservationId = reserveSlotResponse.data.Result.ReservationId;

        // Create walk-in appointment with the obtained ReservationId
        const appointmentData = {
          ...bookAppointmentPayload,
          ReservationId: reservationId,
        };
        const appointmentResponse = await createWalkinAppointment(
          appointmentData
        );
        const walkinData = appointmentResponse.data.Result;

        // Update state and handle UI changes
        setBookedWalkinId(walkinData.AppointmentId);
        setArrivedStatusId(walkinData.ArrivedAppointmentStatusId);
        handleOpen();
      } catch (error: any) {
        // Handle errors
        const errorResponse: PatientSearchError = error.response?.data?.Error;
        const message =
          errorResponse?.Message || ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      }
    }
  };

  const createNewPatient = async (
    userData: ReservationFormFull,
    relationshipData?: RelationshipPayload[]
  ) => {
    let newPatientData: NewPatientDTO = {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      zipCode: userData.zipCode,
      Gender: userData.gender,
      primaryPhoneNo: {
        isdCode: selectedCountryCode,
        phoneNumber: userData.phoneNumber,
      },
      dob: dayjs(userData.dob).format("MM-DD-YYYY"),
      CreatedAtStoreNumber: storeDetails.StoreNumber,
    };
    if (relationshipData) {
      newPatientData["RelatedPatients"] = relationshipData;
    }
    const captchaToken = await fetchRecaptchaToken("Create_New_Patient");
    setNewUserData(userData);
    CreateNewPatient(newPatientData, captchaToken)
      .then((resp: any) => {
        const Result: number = resp.data.Result;
        setExistingPatient({
          Id: Result,
          FirstName: userData.firstName,
          LastName: userData.lastName,
          Email: userData.email,
          ZipCode: userData.zipCode,
          Gender: userData.gender.toLowerCase(),
          PhoneNumber: {
            IsdCode: selectedCountryCode,
            PhoneNumber: userData.phoneNumber,
          },
          Dob: userData.dob,
        });
        setMultiplePatient(false);
        bookAppointment(Result);
        showSnackBar(
          resp?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        const errorResponse: PatientSearchError = error.response?.data?.Error;
        if (errorResponse.Code === "Patient_Account_PhoneExists") {
          setShowDuplicatePhoneAlert(true);
        } else {
          const message =
            errorResponse && errorResponse.Message
              ? errorResponse.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      });
  };

  const createPatientWithRelation = (
    relationshipTypeId: number,
    otherRelationshipTypeId: number,
    isReverseRelationShip: boolean
  ) => {
    setShowSelectRelationshipType(false);
    const relatedPatientData: RelationshipPayload[] = relatedPatient.map(
      (data) => {
        return {
          RelatedPatientId: data.Id,
          RelationTypeId:
            data.Id === selectedRelatedPatient?.Id
              ? relationshipTypeId
              : otherRelationshipTypeId,
          IsReverseRelationshipSelected:
            data.Id === selectedRelatedPatient?.Id
              ? isReverseRelationShip
              : false,
        };
      }
    );
    if (newUserData) {
      createNewPatient(newUserData, relatedPatientData);
    }
  };

  const appointmentBookedHandler = () => {
    if (arrivedStatusId && bookedWalkinId) {
      ChangeAppointmentStatusTabletCheckin(
        bookedWalkinId.toString(),
        arrivedStatusId.toString(),
        { Dob: dob }
      )
        .then((response) => {
          const data = response.data;
          const encryptedId = data?.Result?.EncryptedAppointmentId;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          if (encryptedId) {
            router.push(
              "/self-checking-medical-intake?selfCheckingId=" + encryptedId
            );
          } else {
            router.replace("/self-checkin");
          }
        })
        .catch((err) => {
          const message =
            err && err.message
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          router.replace("/self-checkin");
        });
    } else {
      router.replace("/self-checkin");
    }
  };

  const getListOfRelatedPatient = async () => {
    const captchaToken = await fetchRecaptchaToken(
      "Get_List_Of_Related_Patient"
    );
    GetListOfRelatedPatients(
      phoneNumber,
      selectedCountryCode,
      captchaToken as string
    )
      .then((resp) => {
        const data = resp.data;
        if (data?.Result) {
          setRelatedPatient(data.Result);
          setShowDuplicatePhoneAlert(false);
          setShowRelatedPatientModel(true);
        }
      })
      .catch((error) => {
        const errorResponse: PatientSearchError = error.response?.data?.Error;
        const message =
          errorResponse && errorResponse.Message
            ? errorResponse.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const bookAppointmemtHandler = (patientId: number) => {
    bookAppointment(patientId);
  };

  return (
    <>
      {formStep === 0 && (
        <ReservationForm
          dob={dob}
          phoneNumber={phoneNumber}
          createNewUser={createNewUserHandler}
          findPatientDetails={findPatientDetails}
          back={() => {
            setStepCount(0);
          }}
          selectedCountryCode={selectedCountryCode}
          countryCodes={countryCode}
          multiplePatient={multiplePatient}
        />
      )}
      {formStep === 1 && (
        <NewUserForm
          dob={dob}
          phoneNumber={phoneNumber}
          back={() => {
            setFormStep(0);
          }}
          genders={genders}
          countryCodes={countryCode}
          createNewPatient={createNewPatient}
        />
      )}
      {formStep === 2 && (
        <ExistingUserForm
          back={() => {
            setPhoneNumber(String(existingPatient?.PhoneNumber?.PhoneNumber));
            setFormStep(0);
          }}
          genders={genders}
          patientDetails={existingPatient!}
          bookAppointment={(data) => {
            const patientId = existingPatient?.Id;
            bookAppointmemtHandler(patientId!);
          }}
        />
      )}
      <SubmitAppointmentModal
        openSubmitModal={openSubmitModal}
        appointmentBookedHandler={appointmentBookedHandler}
      />
      <DuplicatePhoneModal
        showDuplicatePhoneAlert={showDuplicatePhoneAlert}
        setShowDuplicatePhoneAlert={setShowDuplicatePhoneAlert}
        handleClose={() => setShowDuplicatePhoneAlert(false)}
        phoneNumber={phoneNumber}
        getListOfRelatedPatient={getListOfRelatedPatient}
      />
      <RelatedPatientModal
        showRelatedPatientModel={showRelatedPatientModel}
        setShowDuplicatePhoneAlert={setShowDuplicatePhoneAlert}
        handleClose={setShowRelatedPatientModel}
        getListOfRelatedPatient={handleClose}
        relatedPatient={relatedPatient}
        setSelectedRelatedPatient={(data) => {
          setSelectedRelatedPatient(data);
          setShowRelatedPatientModel(false);
          setShowSelectRelationshipType(true);
        }}
        handleNoRelation={() => {
          setShowRelatedPatientModel(false);
          setShowNoRelationModal(true);
        }}
      />
      <SelectRelationshipModal
        showSelectRelationshipType={showSelectRelationshipType}
        setShowRelationshipType={setShowSelectRelationshipType}
        handleClose={() => setShowSelectRelationshipType(false)}
        handleSubmit={(
          relationshipTypeId,
          otherRelationshipTypeId,
          isReverseRelationShip
        ) => {
          createPatientWithRelation(
            relationshipTypeId,
            otherRelationshipTypeId,
            isReverseRelationShip
          );
        }}
      />

      <NoRelationConfirmation
        showNoRelationModal={showNoRelationModal}
        setShowNoRelationModal={setShowNoRelationModal}
        handleGoBack={() => {
          setShowNoRelationModal(false);
          setFormStep(0);
        }}
        phoneNumber={phoneNumber}
      />
    </>
  );
};

export default LeftSideOfUser;
