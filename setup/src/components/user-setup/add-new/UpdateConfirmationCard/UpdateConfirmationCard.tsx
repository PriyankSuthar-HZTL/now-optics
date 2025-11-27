import { Box, Button, Typography } from "@mui/material";
import style from "./UpdateConfirmationCard.module.scss";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const UpdateConfirmationCard = ({
  setUpdateConfirmationModalOpenStatus,
  setModalOpen,
}: {
  setUpdateConfirmationModalOpenStatus: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { showSnackBar } = useSnackBar();
  const [deleteButtonDisabled, setDeleteButtonDisabled] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleDelete = () => {
    setDeleteButtonDisabled(true);
    setUpdateConfirmationModalOpenStatus(true);
    setModalOpen(false);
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
          Caution: Proceeding with the change in user type will result in the
          loss of associated data. Are you sure you want to proceed?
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
            onClick={handleDelete}
            data-testid="rule-delete-modal-delete-button"
            disabled={deleteButtonDisabled}
          >
            Confirm
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default UpdateConfirmationCard;
