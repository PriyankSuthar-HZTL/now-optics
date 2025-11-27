import { Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import CenterHeading from "../CenterHeading/CenterHeading";
import styles from "./CreateNewSubsSection.module.scss";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

/**
 * A single step component in the "Create New Subscription" flow.
 * Displays an icon, heading, subheading, and a paragraph, all localized using i18next.
 *
 * @param keyName - The key suffix used to retrieve content for this step from translation data.
 */
function Step({ keyName }: { keyName: string }) {
  const { t } = useTranslation();

  return (
    <Grid container xs={12} md={3} flexWrap={"nowrap"} flexDirection={"column"}>
      <Grid
        container
        flexWrap={"nowrap"}
        flexDirection={"row"}
        justifyContent={"start"}
        alignItems={"center"}
        gap={2}
        paddingLeft={{ xs: 0, md: 2.5 }}
        marginTop={0}
        marginBottom={{ xs: 2, md: 3 }}
      >
        <Image
          src={`${BASE_IMAGE_URL}${t(
            `EASY_REORDER_PAGE.CREATE_NEW_SUBS.${keyName}_SECTION_IMG`
          )}`}
          alt={""}
          width={54}
          height={54}
          className={`${styles.stepImg}`}
        />
        <div>
          <Grid marginBottom={0.5} className={`${styles.stepHead}`}>
            {t(`EASY_REORDER_PAGE.CREATE_NEW_SUBS.${keyName}_SECTION_H`)}
          </Grid>
          <div className={`${styles.stepSubHead}`}>
            {t(`EASY_REORDER_PAGE.CREATE_NEW_SUBS.${keyName}_SECTION_SUB_H`)}
          </div>
        </div>
      </Grid>
      <p className={`${styles.para}`}>
        {t(`EASY_REORDER_PAGE.CREATE_NEW_SUBS.${keyName}_SECTION_PARAGRAPH`)}
      </p>
    </Grid>
  );
}

/**
 * A section component that explains how to create a new subscription.
 * It includes a heading and a series of instructional steps (select, assign, checkout).
 */
function CreateNewSubsSection() {
  const { t } = useTranslation();

  return (
    <div className={`${styles.wrapper}`}>
      <Grid
        paddingTop={{ xs: 5, md: 10 }}
        paddingBottom={{ xs: 3, md: 5 }}
        paddingX={{ xs: 3, md: 0 }}
      >
        <CenterHeading
          heading={t("EASY_REORDER_PAGE.CREATE_NEW_SUBS.HEADING")}
          subHeading={t("EASY_REORDER_PAGE.CREATE_NEW_SUBS.SUB_HEADING")}
        />
        <Grid
          marginTop={{ xs: 4, md: 8 }}
          container
          gap={{ xs: 4, md: 12 }}
          paddingX={{ xs: 1, sm: 6 }}
          justifyContent={"center"}
          alignItems={"start"}
        >
          <Step keyName="SELECT" />
          <Step keyName="ASSIGN" />
          <Step keyName="CHECKOUT" />
        </Grid>
      </Grid>
    </div>
  );
}

export default CreateNewSubsSection;
