import React, {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import { SNACKBAR_COLOR_TYPE } from "../../../host/src/constants/common.constants";
import { SchedulerSetUpStatusManualDTO } from "../types/appointmentsService.types";
import { DoctorSchedulerConextPropsDTO as ContextPropsDTO } from "../types/appointments.types";
import { getAppointmentStatusesManual } from "../service/appointments.service";
import { useSnackBar } from "./SnackbarContext";
import { ERROR_MESSAGE } from "../../../host/src/constants/auth.constants";
import { AlertColor } from "@mui/material";
export interface AppointmentsSetupDataContextDTO {
  getAppointmentStatuses: () => void;
  appointmentStatusList: SchedulerSetUpStatusManualDTO[] | null;
}

export const AppointmentsSetupDataContext =
  createContext<AppointmentsSetupDataContextDTO>({
    getAppointmentStatuses: () => {},
    appointmentStatusList: null,
  });

export const AppointmentsSetupDataContextProvider = (
  props: ContextPropsDTO
) => {
  const [statusList, setStatusList] = useState<
    SchedulerSetUpStatusManualDTO[] | null
  >(null);

  const { showSnackBar } = useSnackBar();

  const getAppointmentStatuses = useCallback(() => {
    getAppointmentStatusesManual()
      .then((response) => {
        const statusList = response?.data?.Result;
        setStatusList(statusList);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getAppointmentStatuses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    appointmentStatusList: statusList,
    getAppointmentStatuses: getAppointmentStatuses,
  };
  return (
    <AppointmentsSetupDataContext.Provider value={value}>
      {props.children}
    </AppointmentsSetupDataContext.Provider>
  );
};
