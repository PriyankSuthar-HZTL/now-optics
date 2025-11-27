import { Box, Button, Typography } from "@mui/material";

import style from "./PdResult.module.scss";
import dynamic from "next/dynamic";
import { PDResultData } from "@/types/guided-sales.types";
import Image from "next/image";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<any>;

interface Props {
  pdData: PDResultData;
  handleClose: () => void;
}

const PDResult = (props: Props) => {
  return (
    <Box className={style.pdModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {"Pupil Distance"}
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
          <Image src={props.pdData.image} width={800} height={500} alt={""} />
        </Box>
        <Box>
          <p> OU_PD: {props.pdData.OU_PD}</p>
          <p> OS_PD: {props.pdData.OS_PD}</p>
          <p> OD_PD: {props.pdData.OD_PD}</p>
        </Box>
      </Box>
    </Box>
  );
};

export default PDResult;
