import { Box, Button, Typography } from "@mui/material";
import style from "./ClaimDetails.module.scss";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import ClaimDetailsTable from "./ClaimDetailsTable/ClaimDetailsTable";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function ClaimDetails(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  claimId: number;
}) {
  const { claimId, setModalOpen } = props;
  const handleClose = () => {
    setModalOpen(false);
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          Claim Details
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="claim-details-modal-close-button"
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
      <Box className={style.claimDetailsWrapper}>
        <Box className={style.claimDetailsContainer}>
          <Box className={style.claimDeatils}>
            <ClaimDetailsTable claimId={claimId} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ClaimDetails;
