import React from "react";
import style from "../AddNew.module.scss";
import { Box, Button, Typography } from "@mui/material";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const AddLicense = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const handleClose = () => props.setModalOpen(false);
  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          Add User
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-license-modal-close-button"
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
    </Box>
  );
};

export default AddLicense;
