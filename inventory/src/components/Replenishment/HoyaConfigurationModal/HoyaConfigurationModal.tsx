import { Box, Button, TextField, Typography, styled } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FC } from "react";
import styles from "./HoyaConfigurationModal.module.scss";
import HoyaConfigurationTable from "./HoyaConfigurationTable";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

interface HoyaConfigurationModalProps {
  handleCloseModal: () => void;
}

const HoyaConfigurationModal: FC<HoyaConfigurationModalProps> = ({
  handleCloseModal,
}) => {
  return (
    <Box className={styles.modalWrapper}>
      <Box className={styles.modalHeader}>
        <Typography variant="h1" className={styles.modalTitle}>
          Replenishment Frequency
        </Typography>
        <Button sx={{ minWidth: "0px" }} onClick={handleCloseModal}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={styles.tableWrapper}>
        <HoyaConfigurationTable />
      </Box>
    </Box>
  );
};

export default HoyaConfigurationModal;
