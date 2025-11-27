import { AlertColor, Box, Button, Typography } from "@mui/material";
import style from "./DeleteCarrierCard.module.scss";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useState } from "react";
import { DeleteInsuranceCarrier } from "../../../service/insuranceCarrier.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const DeleteCarrierCard = ({
  id,
  setModalOpen,
  getInsuranceCarriersData,
}: {
  id: number;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getInsuranceCarriersData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [deleteButtonDisabled, setDeleteButtonDisabled] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleDelete = () => {
    setDeleteButtonDisabled(true);
    DeleteInsuranceCarrier(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarriersData();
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
          data-testid="insurance-carrier-delete-modal-close-button"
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
          Do you want to Delete Insurance carrier?
        </Typography>
        <Box className={style.buttonContaier}>
          <Button
            className={style.cancelBtn}
            variant="contained"
            color="primary"
            onClick={handleClose}
            data-testid="insurance-carrier-delete-modal-cancel-button"
          >
            Cancel
          </Button>
          <Button
            className={style.deleteBtn}
            variant="contained"
            color="primary"
            onClick={handleDelete}
            data-testid="insurance-carrier-delete-modal-delete-button"
            disabled={deleteButtonDisabled}
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default DeleteCarrierCard;
