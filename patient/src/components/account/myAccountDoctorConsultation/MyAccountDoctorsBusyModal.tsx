import style from "./MyAccountDoctorConsultation.module.scss";
import React from "react";
import { Box, Button } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const MyAccountDoctorsBusyModal = (props: any) => {
  const handleClose = () => {
    props.setModalOpen(false);
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={`${style.modalHeader}`}>
        <Box className={style.modalBody}>
          <p>
            All doctors are assisting other patients at this time. Please try
            again later.
          </p>
        </Box>
        <Button onClick={handleClose}>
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

export default MyAccountDoctorsBusyModal;
