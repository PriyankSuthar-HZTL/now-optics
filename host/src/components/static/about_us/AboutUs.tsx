import Link from "next/link";
import { Card, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";

import { CTLBanner } from "@/components/banner";
import style from "./AboutUs.module.scss";
import { ImageUrlConstants } from "@/constants/image.url.constants";

const AboutUs = () => {
  const { t } = useTranslation();
  const IMAGES = ImageUrlConstants.ABOUT_US;

  const getBannerUrl = (
    device: "mobile" | "tabletAndDesktop"
  ) => {
    const bannerUrls = {
      mobile: IMAGES.SO.MOBILE_BANNER,
      tabletAndDesktop: IMAGES.SO.DESKTOP_BANNER
    };

    return bannerUrls[device] || "";
  };

  return (
    <div className={style.aboutUsContainer}>
      <CTLBanner
        banner={{
          mobile: {
            alt: t("ABOUT_US.BANNER_TITLE"),
            src: getBannerUrl("mobile"),
          },
          tabletAndDesktop: {
            alt: t("ABOUT_US.BANNER_TITLE"),
            src: getBannerUrl("tabletAndDesktop"),
          },
        }}
        title={{
          as: "p",
          text: t("ABOUT_US.BANNER_TITLE"),
          className: "colorVisionTestBannerTitle",
        }}
      />

      <div className={style.gridContainer}>
        <div className={style.contentContainer}>
          <div className={style.content}>
            <h1>{t("ABOUT_US.WE_MAKE_EYE_CARE_EASY")}</h1>
            <>
              <p>{t("ABOUT_US.SINCE_OPENING")}</p>
              <p>{t("ABOUT_US.WE_UNDERSTAND")}</p>
              <p>{t("ABOUT_US.AS_ALWAYS")}</p>
            </>
            <div className={style.visionMissionTitle}>
              <div className={style.visionTitle}>
                <h2>{t("ABOUT_US.VISION")}</h2>
                <p>{t("ABOUT_US.WE_BELIEVE")}</p>
              </div>
              <div>
                <h2>{t("ABOUT_US.MISSION")}</h2>
                <p>{t("ABOUT_US.MAKING_EYE_CARE_EASY")}</p>
              </div>
            </div>
            <div className={style.valueTitle}>
              <h2>{t("ABOUT_US.VALUES")}</h2>
            </div>
            <Grid container spacing={4}>
              <Grid item xs={12} md>
                <Card className={style.cardContainer}>
                  <div className="aboutUsValuesCircle">
                    <div className="aboutUsValuesCircleTitle">
                      {t("ABOUT_US.I")}
                    </div>
                  </div>
                  <h4>{t("ABOUT_US.INTEGRITY")}</h4>
                  <p>{t("ABOUT_US.WE_SEE_INTEGRITY")}</p>
                </Card>
              </Grid>
              <Grid item xs={12} md>
                <Card className={style.cardContainer}>
                  <div className="aboutUsValuesCircle">
                    <div className="aboutUsValuesCircleTitle">
                      {t("ABOUT_US.C")}
                    </div>
                  </div>
                  <h4>{t("ABOUT_US.COLLABORATION")}</h4>
                  <p>{t("ABOUT_US.WE_SEE_COLLABORATION")}</p>
                </Card>
              </Grid>
              <Grid item xs={12} md>
                <Card className={style.cardContainer}>
                  <div className="aboutUsValuesCircle">
                    <div className="aboutUsValuesCircleTitle">
                      {t("ABOUT_US.A")}
                    </div>
                  </div>
                  <h4>{t("ABOUT_US.ACCOUNTABILITY")}</h4>
                  <p>{t("ABOUT_US.WE_SEE_ACCOUNTABILITY")}</p>
                </Card>
              </Grid>
              <Grid item xs={12} md>
                <Card className={style.cardContainer}>
                  <div className="aboutUsValuesCircle">
                    <div className="aboutUsValuesCircleTitle">
                      {t("ABOUT_US.R")}
                    </div>
                  </div>
                  <h4>{t("ABOUT_US.RESPECT")}</h4>
                  <p>{t("ABOUT_US.WE_SEE_RESPECT")}</p>
                </Card>
              </Grid>
              <Grid item xs={12} md>
                <Card className={style.cardContainer}>
                  <div className="aboutUsValuesCircle">
                    <div className="aboutUsValuesCircleTitle">
                      {t("ABOUT_US.E")}
                    </div>
                  </div>
                  <h4>{t("ABOUT_US.EMPOWERMENT")}</h4>
                  <p>{t("ABOUT_US.WE_SEE_EMPOWERMENT")}</p>
                </Card>
              </Grid>
            </Grid>
            <div className="aboutus-disclaimer">
              <p>
                {t("ABOUT_US.FOR_MORE_INFORMATION")}{" "}
                <Link href="https://nowoptics.com/" target="_blank">
                  {t("ABOUT_US.CLICK_HERE")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
