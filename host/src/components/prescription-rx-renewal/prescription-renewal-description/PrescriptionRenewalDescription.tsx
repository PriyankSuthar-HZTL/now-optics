import { Box, Button, Popover, Typography } from "@mui/material";
import { ImageUrlConstants } from "@/constants/image.url.constants";
import Image from "next/image";
import useResponsive from "@/hooks/useResponsive";
import style from "./PrescriptionRenewalDescription.module.scss";
import { RX_RENEWAL_CONSTANT } from "@/constants/RxRenewal.constants";
import { useRouter } from "next/router";
import { useState } from "react";
import NonBusinessHrsInfo from "@/components/nonBusinessHrsInfoModel/NonBusinessHrsInfo";

const PrescriptionRenewalDescription = ({
  isBusinessHours,
  timingConfig,
  messages,
}: {
  isBusinessHours: boolean;
  timingConfig: any;
  messages: any;
}) => {
  const hasReached = useResponsive();
  const router = useRouter();
  const [openModel, setOpenModel] = useState<boolean>(false);
  const handleClose = () => {
    setOpenModel(!openModel);
  };
  const [anchorEl, setAnchorEl] = useState<HTMLParagraphElement | null>(null);

  const handleClick = (
    event: React.MouseEvent<HTMLParagraphElement, MouseEvent>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <>
      <Box className={style.descriptionContainer}>
        <Box className={style.container}>
          <Box className={style.imageContainer}>
            <Image
              alt="Prescription Description"
              className={style.bannerImage}
              src={
                hasReached.xl
                  ? ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
                      .RENEWAL_DESCRIPTION_SECTION_DESKTOP
                  : ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
                      .RENEWAL_DESCRIPTION_SECTION_MOBILE
              }
              width={615}
              height={453}
              layout="responsive"
            />
          </Box>
          <Box className={style.textContainer}>
            <Box>
              <p className={style.firstText}>
                Happy with your vision, but need a new prescription?
              </p>
            </Box>
            <Box>
              <Typography variant="body1" className={style.midText}>
                Renew your expired prescription with a Live Technician from the
                comfort of your home computer.
              </Typography>
            </Box>
            <Box>
              <Typography variant="body1" className={style.lastText}>
                Prescription Renewal is FREE* with the purchase glasses or
                contact lenses. Start shopping today!
              </Typography>
              <p
                className={style.offerDetails}
                onClick={(e) => handleClick(e)}
              >{`See Offer Details >`}</p>
            </Box>
            <Box className={style.btnContainer}>
              <Button
                className={style.visionBtn}
                onClick={() => {
                  if (!hasReached.md) {
                    setOpenModel(true);
                  } else if (isBusinessHours) {
                    router.push("/prescription-renewal/start");
                  } else {
                    setOpenModel(true);
                  }
                }}
              >
                <span>{RX_RENEWAL_CONSTANT.RENEWAL_DESCRIPTION_BUTTON}</span>
              </Button>
            </Box>
          </Box>
        </Box>
              <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClosePopover}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        slotProps={{ paper: { sx: { maxWidth: hasReached.md ? "450px" : "260px" , padding:"20px" } } }}
      >
        <p  className={style.popoverText}>
          *Online Prescription Renewal is not a comprehensive eye exam and
          cannot check the health of your eyes. If your vision has changed, we
          will refer you for a comprehensive eye exam at one of our nearby
          locations. Without an eyeglass or contact lens purchase, Prescription
          Renewal is $20.
        </p>
      </Popover>

      </Box>
      {openModel && (
        <NonBusinessHrsInfo
          open={openModel}
          handleClose={handleClose}
          content={RX_RENEWAL_CONSTANT.NON_BUSINESS_HOURS_HEADING2}
          timingConfig={timingConfig}
          messages={messages}
        />
      )}
    </>
  );
};

export default PrescriptionRenewalDescription;
