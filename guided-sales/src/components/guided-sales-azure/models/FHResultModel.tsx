import React from "react";
import style from "./PdResult.module.scss";
import { Box, Button, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import { FHResult } from "@/types/guided-sales.types";
import Image from "next/image";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<any>;

interface Props {
  fhData: FHResult;
  handleClose: () => void;
}

function FHResultModel(props: Props) {
  return (
    <Box className={style.pdModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {"FH "}
        </Typography>
        <Button onClick={props.handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.pdResultContainer}>
        <Box>
          <Image src={props.fhData.shimg} width={800} height={500} alt={""} />
        </Box>
        <Box>
          <p> Left eye bifocal: {props.fhData.left_eye_bifocal}</p>
          <p> Left eye progressive: {props.fhData.left_eye_progressive}</p>
          <p> Right eye by focal: {props.fhData.right_eye_bifocal}</p>
          <p> Right eye progressive: {props.fhData.right_eye_progressive}</p>
        </Box>
      </Box>
    </Box>
  );
}

export default FHResultModel;
