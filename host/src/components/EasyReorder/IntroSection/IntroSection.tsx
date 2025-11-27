import { Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import styles from "./IntroSection.module.scss";
import { Fragment } from "react";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

/**
 * Renders a single subheading block with an image and translated multiline text.
 * The text is split by `<br>` markers and rendered with actual line breaks.
 */
function SubHeading({ index }: { index: number }) {
  const { t } = useTranslation();

  const subHeading = t(`EASY_REORDER_PAGE.INTRO.SUB_HEADING_${index}`).split(
    "<br>"
  );

  return (
    <Grid
      sm={3.5}
      xs={12}
      container
      flexWrap={"nowrap"}
      flexDirection={{ xs: "row", sm: "column" }}
      alignItems={"center"}
      justifyContent={"center"}
      gap={2}
      paddingX={{ xs: 3, sm: 0 }}
      paddingY={{ xs: 0.75, sm: 0 }}
    >
      <Image
        src={`${BASE_IMAGE_URL}${t(
          `EASY_REORDER_PAGE.INTRO.SUB_HEADING_${index}_IMG`
        )}`}
        alt={""}
        width={122}
        height={122}
        className={`${styles.subHeadingImg}`}
      />
      <h2 className={`${styles.subHeading}`}>
        {subHeading.map((v, i) => (
          <Fragment key={i}>
            {v}
            {i + 1 < subHeading.length && <br />}
          </Fragment>
        ))}
      </h2>
    </Grid>
  );
}

/**
 * Displays the introductory section with a main heading and three subheading blocks.
 * Each subheading includes an image and multiline translated text.
 */
function IntroSection() {
  const { t } = useTranslation();

  return (
    <div className={`${styles.wrapper}`}>
      <div className={`${styles.introSection}`}>
        <Grid
          paddingTop={{ xs: 3, sm: 6 }}
          paddingBottom={{ xs: 5, sm: 8 }}
          container
          rowGap={2}
          justifyContent={"center"}
          alignItems={"start"}
        >
          <Grid
            md={4}
            xs={12}
            container
            alignItems={"center"}
            justifyContent={"center"}
            flexWrap={"nowrap"}
            paddingX={3}
            paddingY={{ xs: 0, sm: 3 }}
            gap={2}
          >
            <Image
              src={`${BASE_IMAGE_URL}${t(
                "EASY_REORDER_PAGE.INTRO.HEADING_IMG"
              )}`}
              alt={""}
              width={137}
              height={137}
              className={`${styles.headingImg}`}
            />
            <h1 className={`${styles.heading}`}>
              {t("EASY_REORDER_PAGE.INTRO.HEADING")}
            </h1>
          </Grid>
          <Grid
            container
            gap={2}
            md={7}
            xs={12}
            alignItems={"start"}
            justifyContent={"center"}
          >
            <SubHeading index={1} />
            <SubHeading index={2} />
            <SubHeading index={3} />
          </Grid>
        </Grid>
      </div>
    </div>
  );
}

export default IntroSection;
