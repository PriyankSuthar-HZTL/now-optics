import { useSnackBar } from "@/contexts/SnackbarContext";
import { ReactivePatientCommunicationRecord } from "@/service/patientCommunication.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import React from "react";

function useSwitchControl(
  value: boolean,
  setViewActive: React.Dispatch<React.SetStateAction<boolean>>
) {
  const [flag, setFlag] = React.useState(value);
  const { showSnackBar } = useSnackBar();

  const handleChangeSwitch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFlag(event.target.checked);
  };

  const reactiveRecord = async (Id: number) => {
    try {
      const result = await ReactivePatientCommunicationRecord(Id);
      setFlag(false);
      setViewActive(true);
      showSnackBar(
        result?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
    } catch (err: any) {
      showSnackBar(
        err.response
          ? err.response.data.Error.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };
  return {
    flag,
    handleChangeSwitch,
    setFlag,
    reactiveRecord,
  };
}

export default useSwitchControl;
