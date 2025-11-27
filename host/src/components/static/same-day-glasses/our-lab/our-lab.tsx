import { useTranslation } from "react-i18next";
import { InternalLinkPrimary } from "@/components/internal-link";
import { PlayVideoOnClick } from "./play-video-on-click";
import styles from "./our-lab.module.scss";

export const OurLab = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <section className={`content-wrapper ${styles.lab}`}>
      <div className={styles["video-container"]}>
        <h2
          className={`${styles.content__title} ${styles["content__title--mobile"]}`}
        >
          {t("SAME_DAY_GLASSES.OUR_LAB_TITLE")}
        </h2>

        <PlayVideoOnClick />
      </div>

      <div className={styles.content}>
        <h2
          className={`${styles.content__title} ${styles["content__title--desktop"]}`}
        >
          {t("SAME_DAY_GLASSES.OUR_LAB_TITLE")}
        </h2>

        <p className={styles.content__description}>
          {t("SAME_DAY_GLASSES.OUR_LAB_DESCRIPTION")}
        </p>

        <InternalLinkPrimary
          href="/book-eye-exam"
          className={styles.content__cta}
        >
          {t("SAME_DAY_GLASSES.OUR_LAB_CTA")}
        </InternalLinkPrimary>
      </div>
    </section>
  );
};

OurLab.displayName = "OurLab";
