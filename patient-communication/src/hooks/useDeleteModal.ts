import { useSnackBar } from "@/contexts/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import React from "react";
import { DeletePatientCommunicationRecord } from "@/service/patientCommunication.service";

function useDeleteModal(setId: React.Dispatch<React.SetStateAction<number>>) {
  const [open, setOpen] = React.useState(false);
  const { showSnackBar } = useSnackBar();

  const deteteAction = async (Id: number) => {
    try {
      const result = await DeletePatientCommunicationRecord(Id);
      setOpen(false);
      setId(0);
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
    openDeleteModal: open,
    setOpenDeleteModal: setOpen,
    deteteAction,
  };
}

export default useDeleteModal;
