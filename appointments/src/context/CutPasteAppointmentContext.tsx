import React, {
  useState,
  createContext,
  useEffect,
  useCallback,
} from "react";
import {
  DoctorSchedulerConextPropsDTO as ContextPropsDTO,
  CutPasteAppointmentContextDTO,
  SchedulerDataItemDTO,
} from "../types/appointments.types";
import {
  createReservation,
  deleteReservation,
  editAppointment,
  getAppointmentById,
} from "../service/appointments.service";
import { useSnackBar } from "./SnackbarContext";
import { ERROR_MESSAGE } from "../../../host/src/constants/auth.constants";
import {
  APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2,
  SNACKBAR_COLOR_TYPE,
} from "../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import {
  CreateAppointmentBodyDataDTO,
  CreateReservationBodyDataDTO,
  GetappointmentByIdResultDTO,
} from "../types/appointmentsService.types";
import dayjs from "dayjs";

export const CutPasteAppointmentContext =
  createContext<CutPasteAppointmentContextDTO>({
    isAppointmentSelected: false,
    selectedAppointmentData: null,
    setAppointementId: (id) => {},
    targetedSlotData: null,
    setTargetedSlotData: () => {},
    isPasted: false,
    resetCutPasteAppointmentContext: () => {},
    isCutPaste: true,
    isDragDrop: false,
    setIsDragDrop: () => {},
  });

export const CutPasteAppointmentContextProvider = (props: ContextPropsDTO) => {
  const { children } = props;

  const [targetedSlotData, setTargetedSlotData] =
    useState<SchedulerDataItemDTO | null>(null);

  const [isCutPaste, setIsCutPaste] = useState<boolean>(false);
  const [isDragDrop, setIsDragDrop] = useState<boolean>(false);

  const [isPasted, setIsPasted] = useState<boolean>(false);
  const [reservationId, setReservationId] = useState<number | null>(null);

  const [appointmentDetails, setAppointmentDetails] =
    useState<GetappointmentByIdResultDTO | null>(null);

  const handleSetAppointmentId = (appointmentId: number) => {
    if (!!appointmentId) {
      getAppointmentById(String(appointmentId))
        .then((response) => {
          const appointmentData = response?.data?.Result;
          setAppointmentDetails(appointmentData);
          if (!isDragDrop) {
            setIsCutPaste(true);
          }
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const resetCutPasteAppointmentContext = () => {
    setAppointmentDetails(null);
    setTargetedSlotData(null);
    setIsCutPaste(false);
    setIsPasted(false);
    setIsDragDrop(false);
  };

  const { showSnackBar } = useSnackBar();

  const createReservationHandler = useCallback(async () => {
    if (!appointmentDetails || !targetedSlotData) {
      return;
    }

    const isSameSlot =
      dayjs(appointmentDetails.AppointmentDateAndTime).isSame(
        dayjs(targetedSlotData.start),
        "minute"
      ) &&
      Number(targetedSlotData.examRoom) ===
        Number(appointmentDetails.StoreExamRoomId) &&
      isDragDrop;

    if (isSameSlot) {
      // If the appointment details match the targeted slot and is a drag-drop, clear data
      resetCutPasteAppointmentContext();
      return;
    }

    setReservationId(null);

    const createReservationPayload: CreateReservationBodyDataDTO = {
      AppointmentDateAndTime: dayjs(targetedSlotData.start).format(
        APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2
      ),
      StoreExamRoomId: String(targetedSlotData.examRoom),
      AppointmentTypeId: String(appointmentDetails.AppointmentTypeId),
      OnSiteDoctorRequired: Number(appointmentDetails.OnSiteDoctorRequired),
      PatientId: appointmentDetails.PatientId as number,
      AppointmentId: Number(appointmentDetails.Id),
    };

    const appointmentPayload: CreateAppointmentBodyDataDTO = {
      AppointmentDateAndTime: dayjs(targetedSlotData.start).format(
        APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2
      ),
      CreatedByStoreId: Number(targetedSlotData.associatedWithStoreId),
      StoreExamRoomId: String(targetedSlotData.examRoom),
      PatientId: String(appointmentDetails.PatientId),
      AppointmentTypeId: String(appointmentDetails.AppointmentTypeId),
      ReservationId: Number(""), // Placeholder; will be updated after reservation creation
      CallReferenceNumber: appointmentDetails.CallReference
        ? String(appointmentDetails.CallReference)
        : "0",
      OnSiteDoctorRequired: Number(appointmentDetails.OnSiteDoctorRequired),
      ReasonForInHouseDoctor: appointmentDetails.ReasonForInHouseDoctorId
        ? String(appointmentDetails.ReasonForInHouseDoctorId)
        : null,
      SpecialNeedsId: appointmentDetails.SpecialNeedsId
        ? String(appointmentDetails.SpecialNeedsId)
        : null,
      Notes: appointmentDetails.Note,
    };

    try {
      const response = await createReservation(createReservationPayload);
      const reservationId = response?.data?.Result?.ReservationId;

      if (reservationId) {
        appointmentPayload.ReservationId = Number(reservationId);
        setReservationId(reservationId);
        await editAppointmentAPI(
          appointmentDetails.Id as number,
          appointmentPayload
        );
      }
    } catch (error: any) {
      // Reset context and handle errors
      resetCutPasteAppointmentContext();
      showSnackBar(
        error.response?.data?.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appointmentDetails, targetedSlotData]);

  const deleteReservationHandle = useCallback(
    async (reservationToDelete: number) => {
      try {
        await deleteReservation(String(reservationToDelete));
        // Set reservation to null
        setReservationId(null);
      } catch (error: any) {
        showSnackBar(
          error.response?.data?.Error?.Message ||
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const editAppointmentAPI = async (
    appointmentId: number,
    data: CreateAppointmentBodyDataDTO
  ) => {
    if (!data || !appointmentId) {
      return;
    }

    try {
      const response = await editAppointment(String(appointmentId), data);

      showSnackBar(
        response?.data?.SuccessMessage || "Appointment updated successfully.",
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );

      // Reset states and context
      setAppointmentDetails(null);
      setTargetedSlotData(null);
      setIsCutPaste(false);
      setIsDragDrop(false);
      setIsPasted(true);
    } catch (error: any) {
      if (data.ReservationId) {
        await deleteReservationHandle(data.ReservationId);
      }
      resetCutPasteAppointmentContext();

      showSnackBar(
        error.response?.data?.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    createReservationHandler();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [createReservationHandler]);

  const value = {
    setAppointementId: handleSetAppointmentId,
    isAppointmentSelected: !!appointmentDetails,
    selectedAppointmentData: appointmentDetails,
    targetedSlotData: targetedSlotData,
    setTargetedSlotData: setTargetedSlotData,
    isPasted: isPasted,
    isCutPaste: isCutPaste,
    resetCutPasteAppointmentContext: resetCutPasteAppointmentContext,
    isDragDrop: isDragDrop,
    setIsDragDrop: setIsDragDrop,
  };

  return (
    <CutPasteAppointmentContext.Provider value={value}>
      {children}
    </CutPasteAppointmentContext.Provider>
  );
};
