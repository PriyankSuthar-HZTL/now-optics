import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import styles from "./PatientCheckIn.module.scss";
import { PatientCheckInConstants } from "../../constants/patientCheckIn.constants";
import PatientCheckInModal from "./patientCheckInModal/PatientCheckInModal";
const PatientCheckIn = () => {
  const [open, setOpen] = useState<boolean>(false);

  const handleCloseModal = () => {
    setOpen(false);
  };
  const handleOpenModal = () => {
    setOpen(true);
  };
  return (
    <Box className={styles.patientCheckInWrapper}>
      <Button
        className={styles.patientCheckInButton}
        variant="outlined"
        data-testid="patient-checkin-button"
        onClick={handleOpenModal}
      >
        {PatientCheckInConstants.PATIENT_CHEK_IN}
      </Button>
      <PatientCheckInModal open={open} handleClose={handleCloseModal} />
    </Box>
  );
};

export default PatientCheckIn;
