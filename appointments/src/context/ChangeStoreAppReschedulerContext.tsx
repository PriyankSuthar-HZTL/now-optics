import React, { useState, createContext } from "react";
import {
  ChangeStoreAppReschedulerContextDTO,
  DoctorSchedulerConextPropsDTO as ContextPropsDTO,
  SchedulerDataItemDTO,
  StoreDataDTO,
} from "../types/appointments.types";

import { SchedulerStoreSelectActionTypeDTO } from "../../../host/src/types/SideBar.types";
import { APPOINTMENT_SELECT_STORE_ACTION } from "../../../host/src/constants/common.constants";

// Appointment Id of appointment which need to reschedule, storeDetails, slotInfo,
//actionType for creating or Rescheduling.

export const ChangeStoreAppReschedulerContext =
  createContext<ChangeStoreAppReschedulerContextDTO>({
    selectedStoreId: null,
    selectedStoreData: null,
    setSelectedStoreData: (storeData) => {},
    appointmentId: null,
    setAppointmentId: (appointmentId) => {},
    schedulerSlotData: null,
    setSchedulerSlotData: (slotInfoData) => {},
    date: null,
    setDate: (date) => {},
    isSlotSelected: false,
    reSetContext: () => {},
    openRescheduleModal: false,
    setOpenCloseRescheduleModal: (value) => {},
    actionType:
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO,
    setActionType: (action) => {},
  });

export const ChangeStoreAppReschedulerContextProvider = (
  props: ContextPropsDTO
) => {
  const { children } = props;

  const [date, setDate] = useState<Date | null>(null);
  const [selectedStoreData, setSelectedStoreData] =
    useState<StoreDataDTO | null>(null);
  const [appointmentId, setAppointmentId] = useState<number | null>(null);

  const [isSlotSelected, setIsSlotSelected] = useState<boolean>(false);
  const [slotInfoData, setSlotInfoData] = useState<SchedulerDataItemDTO | null>(
    null
  );
  const [actionType, setActionType] =
    useState<SchedulerStoreSelectActionTypeDTO>(
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
    );
  const [openRescheduleModal, setOpenRescheduleModal] =
    useState<boolean>(false);

  const setSlotData = (slotInfoData: SchedulerDataItemDTO) => {
    if (!!slotInfoData) {
      setSlotInfoData(slotInfoData);
      setIsSlotSelected(true);
    }
  };

  const reSetContext = () => {
    setSelectedStoreData(null);
    setAppointmentId(null);
    setSlotInfoData(null);
    setIsSlotSelected(false);
  };

  const setOpenCloseRescheduleModal = (value: boolean) => {
    setOpenRescheduleModal(!!value);
  };

  const value = {
    selectedStoreId: Number(selectedStoreData?.Id),
    selectedStoreData: selectedStoreData,
    setSelectedStoreData: (storeData: StoreDataDTO) => {
      setSelectedStoreData(storeData);
    },
    appointmentId: appointmentId,
    setAppointmentId: setAppointmentId,
    schedulerSlotData: slotInfoData,
    setSchedulerSlotData: setSlotData,
    date: date,
    setDate: (date: Date) => {
      setDate(date);
    },
    isSlotSelected: isSlotSelected,
    reSetContext: reSetContext,
    setOpenCloseRescheduleModal: setOpenCloseRescheduleModal,
    openRescheduleModal: openRescheduleModal,
    actionType: actionType,
    setActionType: setActionType,
  };

  return (
    <ChangeStoreAppReschedulerContext.Provider value={value}>
      {children}
    </ChangeStoreAppReschedulerContext.Provider>
  );
};
