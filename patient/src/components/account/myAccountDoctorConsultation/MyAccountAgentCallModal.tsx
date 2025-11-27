import style from "./MyAccountDoctorConsultation.module.scss";
import React from "react";
import { Box, Button } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Link from "next/link";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const MyAccountAgentCallModal = (props: any) => {
  const handleClose = () => {
    props.setModalOpen(false);
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <p style={{ marginTop: "8px" }}>
          To better assist you, please contact our customer support team at{" "}
          <Link
            className={style.externalLink}
            style={{ whiteSpace: "nowrap" }}
            href="tel:8775185788"
          >
            (877) 518-5788.
          </Link>
        </p>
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
      {/* TODO: We might need this in future */}
      {/* <Box className={style.modalBody}>
        <Link href="tel:8775185788" className={style.btnContainer}>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={style.updateBtn}
          >
            Call Us!
          </Button>
        </Link>
      </Box> */}
    </Box>
  );
};

export default MyAccountAgentCallModal;
