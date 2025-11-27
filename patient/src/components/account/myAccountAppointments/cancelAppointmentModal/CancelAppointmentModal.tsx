import * as React from "react";
import { Box, Modal, Typography, Button } from "@mui/material";
import { CancelAppointmentModalDTO } from "@/types/MyAccount.types";
import style from "./CancelAppointmentModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export const CancelAppointmentModal = (props: CancelAppointmentModalDTO) => {
  const { modalOpen, setModalOpen } = props;
  return (
    <Modal open={modalOpen}>
      <Box className={style.cancelModalWrapper} data-testid="cancel-modal">
        <Box
          className={style.crossIcon}
          onClick={() => setModalOpen(false)}
          data-testid="modal-close"
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </Box>
        <Typography className={style.message}>
          Do you want to cancel your appoitment?
        </Typography>
        <Box className={style.actionButtonWrapper}>
          <Button
            className={style.actionBtn}
            onClick={() => setModalOpen(false)}
            data-testid="close-modal"
          >
            NO
          </Button>
          <Button
            className={style.actionBtn}
            onClick={() => props.cancelAppointment()}
            data-testid="cancel-appointment"
          >
            YES
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
