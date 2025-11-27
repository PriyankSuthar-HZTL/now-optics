import { SectionReference } from "../faq-sections.constants";
import styles from "../faq.module.scss";
import { useTranslation } from "react-i18next";

export const Covid19Section = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <section
      className={styles.content__article}
      id={SectionReference.COVID19_REF}
    >
      <h2 className="informational-page-subtitle">
        {t("FAQ.SAFETY_MEASURES.SECTION_TITLE")}
      </h2>

      <h3 className={styles.content__question}>
        {t("FAQ.SAFETY_MEASURES.Q1")}
      </h3>

      <ul>
        <li>{t("FAQ.SAFETY_MEASURES.A1.P1")}</li>
        <li>{t("FAQ.SAFETY_MEASURES.A1.P2")}</li>
        <li>{t("FAQ.SAFETY_MEASURES.A1.P3")}</li>
      </ul>
    </section>
  );
};

Covid19Section.displayName = "Covid19Section";
