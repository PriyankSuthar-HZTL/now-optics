import {
  SideBarContextDTO,
  DoctorSchedulerConextPropsDTO as SideBarContextPropsDTO,
  StoreDataDTO,
} from "../types/appointments.types";
import React, { createContext, useState, useEffect } from "react";

import { SchedulerStoreSelectActionTypeDTO } from "../../../host/src/types/SideBar.types";
import {
  APPOINTMENT_SELECT_STORE_ACTION,
  AppEvents,
} from "../../../host/src/constants/common.constants";

export const SideBarContext = createContext<SideBarContextDTO>({
  sideBarOpen: false,
  setSidBarOpen: () => {},
  changeStoreOpen: true,
  setChangeStoreOpen: () => {},
  selectedStoreId: "",
  storeData: null,
  openReschedulePrompt: false,
  setOpenCloseReschedulePrompt: () => {},
  secondaryStoreData: null,
  setSecondaryStoreData: () => {},
  changeStoreSelecteCallBack: (data: StoreDataDTO) => {},
  resetContext: () => {},
  actionType: "RESCHEDULE",
  setActionType: (action) => {},
  setStoreData: (data) => {},
});

const SideBarContextProvider = (props: SideBarContextPropsDTO) => {
  const [isSideBarOpen, setIsSideBarOpen] = useState<boolean>(false);
  const [openReschedulePrompt, setOpenReschedulePrompt] =
    useState<boolean>(false);

  const [changeStoreOpen, setChangeStoreOpen] = useState<boolean>(false);
  const [storeData, setStoreData] = useState<StoreDataDTO | null>(() => {
    if (typeof window !== "undefined") {
      let storeInfo = localStorage.getItem("selectedStore");
      return storeInfo ? JSON.parse(storeInfo) : null;
    }
  });
  const [secondaryStoreData, setSecondaryStoreData] =
    useState<StoreDataDTO | null>(null);

  const [actionType, setActionType] =
    useState<SchedulerStoreSelectActionTypeDTO>(
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
    );

  //TODO: on this call back execution will open rescheduler prompt and set the secondary store data
  const changeStoreSelecteCallBack = (
    data: StoreDataDTO,
    actionType: SchedulerStoreSelectActionTypeDTO
  ) => {
    if (!!data && data?.Id !== storeData?.Id && actionType) {
      setActionType(actionType);
      setSecondaryStoreData(data);
      setOpenReschedulePrompt(true);
    }
  };

  const resetContext = () => {
    setStoreData(null);
    setSecondaryStoreData(null);
    setIsSideBarOpen(false);
    setOpenReschedulePrompt(false);
    setActionType(
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
    );
    setChangeStoreOpen(true);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const storeInfo = localStorage.getItem("selectedStore");
      if (!!storeInfo) {
        setStoreData(JSON.parse(storeInfo));
      } else {
        setStoreData(null);
      }
    };
    window.addEventListener(AppEvents.STORE_CHANGE, handleStorageChange);
    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  const handleSetActionType = (action: SchedulerStoreSelectActionTypeDTO) => {
    if (action) {
      setActionType(action);
    }
  };

  const value = {
    sideBarOpen: isSideBarOpen,
    setSidBarOpen: setIsSideBarOpen,
    changeStoreOpen: changeStoreOpen,
    selectedStoreId: !!storeData?.Id ? String(storeData?.Id) : "",
    storeData: storeData,
    setStoreData: setStoreData,
    resetContext: resetContext,
    openReschedulePrompt: openReschedulePrompt,
    setOpenCloseReschedulePrompt: setOpenReschedulePrompt,
    secondaryStoreData: secondaryStoreData,
    setSecondaryStoreData: setSecondaryStoreData,
    changeStoreSelecteCallBack: changeStoreSelecteCallBack,
    actionType,
    setActionType: handleSetActionType,
    setChangeStoreOpen: setChangeStoreOpen,
  };

  return (
    <SideBarContext.Provider value={value}>
      {props.children}
    </SideBarContext.Provider>
  );
};

export default SideBarContextProvider;
