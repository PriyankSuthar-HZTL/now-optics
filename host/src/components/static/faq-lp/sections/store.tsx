import Link from "next/link";
import { SectionReference } from "../faq-sections.constants";
import styles from "../faq.module.scss";
import { TelephoneNumber } from "@/components/telephone-number";
import { SO_DEFAULT_STORE_CONTACT_NUMBER } from "@/constants/common.constants";
import { useTranslation } from "react-i18next";

export const StoreSection = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <section
      className={styles.content__article}
      id={SectionReference.STORE_REF}
    >
      <h2 className="informational-page-subtitle">
        {t("FAQ.STORE.SECTION_TITLE")}
      </h2>

      <h3 className={styles.content__question}>{t("FAQ.STORE.Q1")}</h3>

      <p>
        {t("FAQ.STORE.A1.P1")}{" "}
        <Link href="/schedule-exam" rel="noopener noreferrer" target="_blank">
          {t("FAQ.STORE.A1.P2")}
        </Link>{" "}
        {t("FAQ.STORE.A1.P3")}{" "}
        <TelephoneNumber telephone={SO_DEFAULT_STORE_CONTACT_NUMBER} />{" "}
        {t("FAQ.STORE.A1.P4")}{" "}
        <Link href="/schedule-exam" rel="noopener noreferrer" target="_blank">
          {t("FAQ.STORE.A1.P5")}
        </Link>
      </p>
    </section>
  );
};

StoreSection.displayName = "StoreSection";
