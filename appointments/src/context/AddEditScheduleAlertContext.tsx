import React, { createContext, useState } from "react";

import { ResponseByDateDTO } from "../types/doctorSchedulerSevice.types";
import {
  AddEditScheduleAlertContextDTO,
  DoctorSchedulerConextPropsDTO as ContextPropsDTO,
} from "../types/appointments.types";
import dayjs from "dayjs";
import { DATE_FORMAT } from "../../../host/src/constants/common.constants";

export const AddEditScheduleAlertContext =
  createContext<AddEditScheduleAlertContextDTO>({
    alerts: null,
    addAlerts: (data) => { },
    clearAlerts: () => { },
  });

export const AddEditScheduleAlertContextProvider = (props: ContextPropsDTO) => {
  const [alerts, setAlerts] = useState<string[] | null>(null);
  const addAlerts = (data: ResponseByDateDTO[]) => {
    const transformedAlerts = data.map((item: ResponseByDateDTO) => {
      const message = `${dayjs(item.WorkDate).format(
        DATE_FORMAT
      )} : ${item.Message}`;
      return message;
    });
    setAlerts(transformedAlerts);
  };
  const clearAlerts = () => {
    setAlerts(null);
  };

  const value = {
    alerts,
    addAlerts,
    clearAlerts,
  };
  return (
    <AddEditScheduleAlertContext.Provider value={value}>
      {props.children}
    </AddEditScheduleAlertContext.Provider>
  );
};
