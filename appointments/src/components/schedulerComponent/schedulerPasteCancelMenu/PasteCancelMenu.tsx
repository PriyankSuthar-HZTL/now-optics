import React, { useContext, useRef } from "react";
import { Menu, MenuItem } from "@mui/material";
import styles from "./PasteCancelMenu.module.scss";
import { ShedulerPasteCancelPropsDTO } from "../../../types/appointments.types";
import { SchedulerCustomItemConstants } from "../../../constants/schedulerCustomItem.constants";
import { ShedulerSlotOptionsConstant } from "@/constants/shedulerSlotOptions.constants";
import { CutPasteAppointmentContext } from "@/context/CutPasteAppointmentContext";

const PasteCancelMenu = (props: ShedulerPasteCancelPropsDTO) => {
  const { open, onClose, anchorEle, dataItem } = props;
  const cancelRescheduleMenuRef = useRef<HTMLDivElement>(null);

  const { resetCutPasteAppointmentContext, setTargetedSlotData } = useContext(
    CutPasteAppointmentContext
  );

  const handleMenuClose = () => {
    onClose();
  };

  const handlePasteClick = () => {
    setTargetedSlotData(dataItem);
    onClose();
  };

  const handleCancelClick = () => {
    // clear cut paste context;
    resetCutPasteAppointmentContext();
    onClose();
  };

  return (
    <Menu
      className={styles.cancelRescheduleMenu}
      id="doctor-schduler-cancel-edit-options"
      aria-labelledby="doctor-schduler-cancel-edit-button"
      anchorEl={anchorEle}
      open={open}
      onClose={handleMenuClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      ref={cancelRescheduleMenuRef}
    >
      <MenuItem className={styles.menuItem} onClick={handlePasteClick}>
        {ShedulerSlotOptionsConstant.PASTE}
      </MenuItem>
      <MenuItem className={styles.menuItem} onClick={handleCancelClick}>
        {SchedulerCustomItemConstants.CANCEL}
      </MenuItem>
    </Menu>
  );
};

export default PasteCancelMenu;
