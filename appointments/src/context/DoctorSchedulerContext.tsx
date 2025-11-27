import {
  DoctorSchedulerConextPropsDTO,
  DoctorSchedulerContextDTO,
  DoctorSchedulerContextDataDTO,
} from "../types/appointments.types";
import React, { createContext, useState } from "react";

export const DoctorSchedulerContext = createContext<DoctorSchedulerContextDTO>({
  data: null,
  setData: (data: DoctorSchedulerContextDataDTO | null) => {},
  clearData: () => {},
});

const DoctorSchedulerContextProvider = (
  props: DoctorSchedulerConextPropsDTO
) => {
  const [scheduleData, setScheduleData] =
    useState<DoctorSchedulerContextDataDTO | null>(null);

  const setData = (data: DoctorSchedulerContextDataDTO | null) => {
    setScheduleData(data);
  };

  const clearData = () => {
    setScheduleData(null);
  };

  const value = {
    data: scheduleData,
    setData: setData,
    clearData: clearData,
  };

  return (
    <DoctorSchedulerContext.Provider value={value}>
      {props.children}
    </DoctorSchedulerContext.Provider>
  );
};

export default DoctorSchedulerContextProvider;
