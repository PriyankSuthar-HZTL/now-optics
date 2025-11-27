import React, { useState, createContext, useEffect } from "react";
import {
  AddEditAppointmentContextDTO,
  DoctorSchedulerConextPropsDTO as ContextPropsDTO,
  SchedulerDataItemDTO,
  StoreDataDTO,
} from "../types/appointments.types";
import { deleteReservation } from "../service/appointments.service";
import { useSnackBar } from "./SnackbarContext";
import { ERROR_MESSAGE } from "../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";

export const AddEditAppointmentContext =
  createContext<AddEditAppointmentContextDTO>({
    isChanged: false,
    setIsChanged: (data) => {},
    reservationId: null,
    setReservationId: () => {},
    isDoneAddEdit: false,
    setIsDoneAddEdit: () => {},

    storeId: null,
    selectedStoreData: null,
    setSelectedStoreData: (storeData) => {},
    appointmentId: null,
    setAppointmentId: (appointmentId: number) => {},
    schedulerSlotData: null,
    setSchedulerSlotData: (slotData: SchedulerDataItemDTO) => {},
    openAddEditModal: false,
    setOpenCloseAddEditModal: (value: boolean) => {},
    reSetAddEditContext: () => {},
    isEdit: false,
    isReschedule: false,
    setIsEdit: (value: boolean) => {},
    setIsReschedule: (value: boolean) => {},
    deleteReservationHandler: (callback) => {},
  });

export const AddEditAppointmentContextProvider = (props: ContextPropsDTO) => {
  const { children } = props;

  const [isListOfAppointmentsUpdated, setIsListOfAppointmentsUpdated] =
    useState<boolean>(false);
  const [isDoneAddEdit, setIsDoneAddEdit] = useState<boolean>(false);

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isReschedule, setIsReschedule] = useState<boolean>(false);
  const [selectedStoreData, setSelectedStoreData] =
    useState<StoreDataDTO | null>(null);
  const [reservationId, setReservationId] = useState<number | null>(null);

  const [appointmentId, setAppointmentId] = useState<number | null>(null);
  const [schedulerSlotData, setSchedulerSlotData] =
    useState<SchedulerDataItemDTO | null>(null);
  const [openAddEditModal, setOpenAddEditModal] = useState<boolean>(false);

  const isListChangedHandler = (isUpdated: boolean) => {
    setIsListOfAppointmentsUpdated(isUpdated);
  };

  const handleReSetAddEditContext = () => {
    setIsEdit(false);
    setIsReschedule(false);
    setAppointmentId(null);
    setSelectedStoreData(null);
    setSchedulerSlotData(null);
    setOpenAddEditModal(false);
  };

  useEffect(() => {
    if (!openAddEditModal) {
      handleReSetAddEditContext();
    }
  }, [openAddEditModal]);

  const { showSnackBar } = useSnackBar();

  const deleteReservationHandler = async (callbackToExcute: Function) => {
    await deleteReservation(String(reservationId))
      .then((response) => {
        // set reservation to null;
        setReservationId(null);
        setIsDoneAddEdit(false);
        callbackToExcute();
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSetAppointmentId = (id: number) => {
    setAppointmentId(id);
  };

  const handleOpenAddEditModal = (value: boolean) => {
    setOpenAddEditModal(!!value);
  };

  const handleSetSlotData = (value: SchedulerDataItemDTO) => {
    setSchedulerSlotData(value);
  };

  const handleSetIsEdit = (value: boolean) => {
    setIsEdit(!!value);
    setIsReschedule(false);
  };

  const handleSetIsReschedule = (value: boolean) => {
    setIsReschedule(!!value);
    setIsEdit(false);
  };

  const value = {
    isChanged: isListOfAppointmentsUpdated,
    setIsChanged: isListChangedHandler,
    reservationId: reservationId,
    setReservationId: setReservationId,
    isDoneAddEdit: isDoneAddEdit,
    setIsDoneAddEdit: setIsDoneAddEdit,
    storeId: Number(selectedStoreData?.Id),
    selectedStoreData: selectedStoreData,
    setSelectedStoreData: (storeData: StoreDataDTO) => {
      setSelectedStoreData(storeData);
    },
    appointmentId,
    setAppointmentId: handleSetAppointmentId,
    openAddEditModal,
    setOpenCloseAddEditModal: handleOpenAddEditModal,
    schedulerSlotData,
    setSchedulerSlotData: handleSetSlotData,
    reSetAddEditContext: handleReSetAddEditContext,
    isEdit,
    isReschedule,
    setIsEdit: handleSetIsEdit,
    setIsReschedule: handleSetIsReschedule,
    deleteReservationHandler,
  };

  return (
    <AddEditAppointmentContext.Provider value={value}>
      {children}
    </AddEditAppointmentContext.Provider>
  );
};
