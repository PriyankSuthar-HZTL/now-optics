import { AlertColor, Box, Button, Typography } from "@mui/material";
import style from "./DeleteDoctorInformationCard.module.scss";
import { IconDTO } from "../../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../../../../host/src/constants/auth.constants";

import { DeleteDoctorLicenseApi } from "../../../../../service/userSetup.service";
import { AddUserTableContentDTO } from "../../../../../types/userSetup.types";
import { SetupUserConstants } from "../../../../../constants/user.constants";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const DeleteRuleCard = ({
  id,
  setModalOpen,
  getAddUpdateStatus,
  getDoctorInformation,
  setDoctorInformation,
}: {
  id: number | string;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getAddUpdateStatus: string;
  getDoctorInformation: AddUserTableContentDTO[];
  setDoctorInformation: React.Dispatch<
    React.SetStateAction<AddUserTableContentDTO[]>
  >;
}) => {
  const { showSnackBar } = useSnackBar();
  const [deleteButtonDisabled, setDeleteButtonDisabled] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
  };
  const handleDeleteAdd = () => {
    setDeleteButtonDisabled(true);
    const newDoctorInformation = getDoctorInformation.filter(
      (doctorInformation) => doctorInformation.LicenseNumber !== id
    );
    setDoctorInformation(newDoctorInformation);
    setModalOpen(false);
  };
  const handleDelete = () => {
    setDeleteButtonDisabled(true);
    DeleteDoctorLicenseApi(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeleteButtonDisabled(false);
      });
  };
  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Button
          className={style.closeBtn}
          data-testid="rule-delete-modal-close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.modalBody}>
        <Typography variant="body1" className={style.modalText}>
          Do you want to Delete Doctor License Information ?
        </Typography>
        <Box className={style.buttonContaier}>
          <Button
            className={style.cancelBtn}
            variant="contained"
            color="primary"
            onClick={handleClose}
            data-testid="rule-delete-modal-cancel-button"
          >
            Cancel
          </Button>
          <Button
            className={style.deleteBtn}
            variant="contained"
            color="primary"
            onClick={() => {
              getAddUpdateStatus ===
                SetupUserConstants.ADD_UPDATE_STATUS.UPDATE && handleDelete();
              getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
                handleDeleteAdd();
            }}
            data-testid="rule-delete-modal-delete-button"
            disabled={deleteButtonDisabled}
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default DeleteRuleCard;
