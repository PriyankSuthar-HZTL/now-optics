import { useTranslation } from "react-i18next";

import { TelephoneNumber } from "@/components/telephone-number";
import { SO_DEFAULT_STORE_CONTACT_NUMBER } from "@/constants/common.constants";
import { SectionReference } from "../faq-sections.constants";
import styles from "../faq.module.scss";

export const ReturnPolicySection = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <section
      className={styles.content__article}
      id={SectionReference.RETURN_POLICY_REF}
    >
      <h2 className="informational-page-subtitle">
        {t("FAQ.RETURN_POLICY.SECTION_TITLE")}
      </h2>

      <h3 className={styles.content__question}>{t("FAQ.RETURN_POLICY.Q1")}</h3>
      <p>{t("FAQ.RETURN_POLICY.A1.P1")}</p>
      <p>
        {t("FAQ.RETURN_POLICY.A1.P2")}{" "}
        <TelephoneNumber telephone={SO_DEFAULT_STORE_CONTACT_NUMBER} />
        {t("FAQ.RETURN_POLICY.A1.P3")}
      </p>
      <p>{t("FAQ.RETURN_POLICY.A1.P4")}</p>
      <p>{t("FAQ.RETURN_POLICY.A1.P5")}</p>
      <p>
        {t("FAQ.RETURN_POLICY.A1.P6")}{" "}
        <TelephoneNumber telephone={SO_DEFAULT_STORE_CONTACT_NUMBER} />
        {t("FAQ.RETURN_POLICY.A1.P7")}
      </p>
      <p>
        <small>{t("FAQ.RETURN_POLICY.A1.P8")}</small>
      </p>
    </section>
  );
};

ReturnPolicySection.displayName = "AppointmentSection";
