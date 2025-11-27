import {
  AppointmentsOfPatientPromptPropsDTO,
  Buttontype,
} from "../../types/appointments.types";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  List,
  Typography,
  ListItem,
} from "@mui/material";
import { ChangeStoreRescheduleConstant } from "../../constants/changeStoreReschedule.constants";
import CustomButton from "../common/CustomButton/CustomButton";
import React from "react";
import closeIcon from "../../../../assets/Images/icons/crossIcon.svg";
import Image from "next/image";

import styles from "./AppointmentsOfPatientPrompt.module.scss";
import { PatientAppointentDTO } from "@/types/appointmentsService.types";

export const AppointmentsOfPatientPrompt = (
  props: AppointmentsOfPatientPromptPropsDTO
) => {
  const { open, onClose, noClickHandler, yesClickHandler, data } = props;

  const backClickHandler = () => {
    noClickHandler();
  };
  const continueButtonHandler = () => {
    yesClickHandler();
  };

  const appointmentList = data?.Result?.Appointments?.map(
    (item: PatientAppointentDTO) => {
      const message = `${item.AppointmentStartTime} - ${item.AppointmentEndTime} : ${item.AppointmentType} at store ${item.StoreNumber}`;
      return (
        <ListItem key={message} className={styles.message}>
          {message}
        </ListItem>
      );
    }
  );

  return (
    <Dialog open={open} className={styles.changeStorePrompt}>
      <DialogContent className={styles.content}>
        <Box className={styles.closeIconWrapper}>
          <IconButton aria-label="close-icon-button" onClick={backClickHandler}>
            <Image src={closeIcon} width={12} height={12} alt="close" />
          </IconButton>
        </Box>
        <Typography className={styles.title}>{data?.SuccessMessage}</Typography>
        <Box className={styles.appointmentListWrppaer}>
          <List className={styles.appointmentList}>{appointmentList}</List>
        </Box>
        <Box className={styles.dialogActionWrapper}>
          <CustomButton
            buttonLabel={ChangeStoreRescheduleConstant.BACK}
            buttonType={Buttontype.Secondary}
            clickHandler={backClickHandler}
          />
          <CustomButton
            buttonLabel={ChangeStoreRescheduleConstant.CONTINUE}
            buttonType={Buttontype.Primary}
            clickHandler={continueButtonHandler}
          />
        </Box>
        {/* </Alert> */}
      </DialogContent>
    </Dialog>
  );
};
