import React from "react";

import {
  AppointmentSection,
  Covid19Section,
  EyeExamSection,
  InsuranceAndPaymentSection,
  MyOrderSection,
  // PrescriptionRenewalSection,
  PricingAndPromotionsSection,
  ProductsSection,
  ReturnPolicySection,
  StoreSection,
} from "./sections";
import { NavigationMobile } from "./navigation-mobile";
import { Navigation } from "./navigation";
import styles from "./faq.module.scss";
import { useNavigationSpy } from "./use-navigation-spy";
import { useTranslation } from "react-i18next";
import { CTLBanner } from "@/components/banner";
import { ImageUrlConstants } from "@/constants/image.url.constants";

export const FAQLP = (): JSX.Element => {
  const navigationRef = React.useRef<HTMLDivElement>(null);
  const navigationSpy = useNavigationSpy();
  const { t } = useTranslation();

  return (
    <div>
      <CTLBanner
        banner={{
          mobile: {
            alt: t("FAQ.PAGE_TITLE"),
            src: ImageUrlConstants.FAQ.SO.MOBILE_BANNER,
          },
          tabletAndDesktop: {
            alt: t("FAQ.PAGE_TITLE"),
            src: ImageUrlConstants.FAQ.SO.DESKTOP_BANNER,
          },
        }}
        title={{
          as: "h1",
          className: styles["banner-title"],
          text: t("FAQ.PAGE_TITLE"),
        }}
      />

      <section className={styles.main}>
        <Navigation ref={navigationRef} {...navigationSpy} />

        <article className={styles.content}>
          <AppointmentSection />
          <StoreSection />
          <EyeExamSection />
          <PricingAndPromotionsSection />
          <InsuranceAndPaymentSection />
          <ProductsSection />
          <MyOrderSection />
          {/* <PrescriptionRenewalSection /> Uncomment when feature is done */}
          <ReturnPolicySection />
          <Covid19Section />
        </article>
      </section>

      <NavigationMobile {...{ navigationRef }} {...navigationSpy} />
    </div>
  );
};

FAQLP.displayName = "FAQLP";
