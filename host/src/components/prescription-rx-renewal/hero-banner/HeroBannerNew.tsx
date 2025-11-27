import { Box, Button } from "@mui/material";
import { ImageUrlConstants } from "@/constants/image.url.constants";
import Image from "next/image";
import useResponsive from "@/hooks/useResponsive";
import style from "./hero-banner.module.scss";
import { useRouter } from "next/router";
import { useState } from "react";
import NonBusinessHrsInfo from "@/components/nonBusinessHrsInfoModel/NonBusinessHrsInfo";
import { RX_RENEWAL_CONSTANT } from "@/constants/RxRenewal.constants";

const HeroBannerRxRenewal = ({
  isBusinessHours,
  timingConfig,
  messages,
}: {
  isBusinessHours: boolean;
  timingConfig: any;
  messages: any;
}) => {
  const router = useRouter();
  const hasReached = useResponsive();

  const [openModel, setOpenModel] = useState<boolean>(false);
  const handleClose = () => {
    setOpenModel(!openModel);
  };

  return (
    <>
      <Box
        className={style.heroBannerContainer}
      >
				<Image 
					alt="Prescription renewal"
					className={style.heroBanner}
					src={
						hasReached.md
							? ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
									.HERO_BANNER_PRESCRIPTION_SECTION_DESKTOP
							: ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
									.HERO_BANNER_PRESCRIPTION_SECTION_MOBILE
					}
					width={1915}	
					height={463}
					layout="responsive"
					priority
				/>
        <div className={style.bannerContent}>
          <p className={style.onlineText}>Online Vision Test</p>
          <p className={style.easyText}>Easy. Quick. Convenient.</p>
          <Button
            className={style.getStartedButton}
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
            Get Started
          </Button>
        </div>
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

export default HeroBannerRxRenewal;
