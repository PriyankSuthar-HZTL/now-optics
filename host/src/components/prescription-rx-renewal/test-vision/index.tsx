import { Box } from "@mui/material";
import { ImageUrlConstants } from "@/constants/image.url.constants";
import { PRESCRIPTION_RX_RENEWAL } from "@/constants/prescriptionRxRenewal.constants";
import useResponsive from "@/hooks/useResponsive";
import style from "./testVision.module.scss";
import Image from "next/image";

const TestVisionRxRenewal = () => {
  const hasReached = useResponsive();

  return (
    <Box className={style.centeredContainer}>
      <div>
        <Image
          height={416}
          width={707}
          className={style.image}
          src={
            hasReached.sm
              ? ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
                  .TEST_YOUR_VISION_SECTION_DESKTOP
              : ImageUrlConstants.PRESCRIPTION_RENEWAL_IMG
                  .TEST_YOUR_VISION_SECTION_MOBILE
          }
          alt="Test Your Vision"
        />
      </div>
      <Box className={style.textContainer}>
        <p className={style.headText}>
          {hasReached.sm ? (
            <>
              RENEW YOUR
              <br />
              PRESCRIPTION ONLINE
              <br />
              IN UNDER 10 MINUTES!
            </>
          ) : (
            <>
              RENEW YOUR
              <br />
              PRESCRIPTION ONLINE
              <br />
              IN UNDER 10 MINUTES!
            </>
          )}
        </p>

        <p className={style.contentText}>
          {hasReached.sm ? (
            <>
              As leaders in eye care and innovators in
              <br />
              telehealth, we are now making your eye
              <br />
              care experience better than ever.
            </>
          ) : (
            <>
              As leaders in eye care and innovators in
              <br />
              telehealth, we are now making your eye
              <br />
              care experience better than ever.
            </>
          )}
        </p>
      </Box>
    </Box>
  );
};

export default TestVisionRxRenewal;
