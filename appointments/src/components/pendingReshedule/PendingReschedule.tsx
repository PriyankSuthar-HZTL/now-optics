import { Box, Button } from "@mui/material";
import React, { useState } from "react";
import styles from "./PendingReschedule.module.scss";
import { PendingRescheduleConstants } from "../../constants/pendingReschedule.constants";
import PendingReseduleModal from "./pendingResheduleModal/PendingReseduleModal";

const PendingReshedule = () => {
  const [open, setOpen] = useState<boolean>(false);

  const handleCloseModal = () => {
    setOpen(false);
  };
  const handleOpenModal = () => {
    setOpen(true);
  };
  return (
    <Box className={styles.pendingRescheduleWrapper}>
      <Button
        className={styles.pendingRescheduleButton}
        variant="contained"
        data-testid="pending-reschedule-button"
        onClick={handleOpenModal}
      >
        {PendingRescheduleConstants.PENDING_RESCHEDULE}
      </Button>
      <PendingReseduleModal open={open} handleClose={handleCloseModal} />
    </Box>
  );
};

export default PendingReshedule;
