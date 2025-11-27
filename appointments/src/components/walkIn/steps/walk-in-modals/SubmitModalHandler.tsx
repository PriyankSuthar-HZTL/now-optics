import { Box, Button, Modal } from "@mui/material";
import React from "react";
import style from "../Steps.module.scss";
import { SubmitAppointmentModalProps } from "@/types/bookEyeExamSteps.types";

function SubmitAppointmentModal(props: SubmitAppointmentModalProps) {
  return (
    <Modal
      open={props.openSubmitModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box className={style.modalWrapper}>
        <Box className={style.modalInner}>
          <Box mt={1} className={style.bookEyeExamModalSubTitle}>
            Your appointment has been booked, please continue to complete your
            Medical Form.
          </Box>

          <Box mt={6} className={style.bookAppointmentModalActionWrapper}>
            <Button
              className={style.continueButton}
              onClick={props.appointmentBookedHandler}
            >
              Continue
            </Button>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}

export default SubmitAppointmentModal;
