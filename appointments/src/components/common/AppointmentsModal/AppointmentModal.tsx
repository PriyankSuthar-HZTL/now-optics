import {
  Box,
  Divider,
  IconButton,
  Modal,
  Typography,
} from "@mui/material";
import React from "react";

import styles from "./AppointmentModal.module.scss";
import closeIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import Image from "next/image";
import { AppointmentModalPropsDTO } from "../../../types/appointments.types";

const AppointmentModal = (props: AppointmentModalPropsDTO) => {
  const { open, handleClose, modalHeading, customClass } = props;
  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="patient-check-in-modal"
        aria-describedby="patient-check-in-modal-description"
        className={styles.Modal}
      >
        <Box className={`${styles.appointmentModalWrapper} ${customClass} `}>
          {!!modalHeading && (
            <>
              <Box className={styles.headingOuterWrappper}>
                <Box className={styles.headingWrapper}>
                  <Typography component={"span"} className={styles.heading}>
                    {modalHeading}
                  </Typography>
                </Box>
                <Box className={styles.closeIconWrapper}>
                  <IconButton
                    aria-label="close-icon-button"
                    onClick={handleClose}
                  >
                    <Image
                      src={closeIcon}
                      width={12}
                      height={12}
                      alt="close-icon"
                    />
                  </IconButton>
                </Box>
              </Box>
              <Divider
                component={"div"}
                orientation="horizontal"
                className={styles.divider}
              />
            </>
          )}
          <Box className={styles.modalContent}>{props.modalConent}</Box>
          {props?.footerContent && (
            <Box className={styles.footerContent}>{props.footerContent}</Box>
          )}
        </Box>
      </Modal>
    </>
  );
};

export default AppointmentModal;
