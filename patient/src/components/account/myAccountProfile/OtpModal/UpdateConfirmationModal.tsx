import React from "react";
import { Box, Button, Divider, Modal, Typography } from "@mui/material";
import style from "./UpdateConfirmationModal.module.scss";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { UpdateProfileDTO } from "@/types/MyAccount.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export const UpdateProfileConfirmation = ({ props }: UpdateProfileDTO) => {
  return (
    <Modal open={props.profileUpdateModal}>
      <Box className={style.updateMessageWrapper}>
        <Box className={style.headingWrapper}>
          <Box>
            <Typography className={style.heading}>Profile Update</Typography>
          </Box>
          <div
            onClick={() => props.setProfileUpdateModal(false)}
            className={style.crossIcon}
          >
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </Box>
        <Divider />
        <Box className={style.updateMessageBox}>
          <Typography className={style.updateMessage}>
            Your Profile email/phone number has been updated
          </Typography>
        </Box>
        <Box className={style.closeButtonWrapper}>
          <Button
            className={style.closeButton}
            onClick={() => props.setProfileUpdateModal(false)}
          >
            close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
