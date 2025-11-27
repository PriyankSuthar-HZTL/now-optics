import { NextPage } from "next";
import Head from "next/head";
import { useTranslation } from "react-i18next";

import { FAQLP, FaqHeadMarkups } from "@/components/static/faq-lp";
import React from "react";
import { ITenantDetails } from "@/types/tenant.types";

const FAQPage: NextPage<{
  tenantDetails: ITenantDetails;
}> = ({ tenantDetails }): JSX.Element => {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t("FAQ.META.TITLE")}</title>
        <meta name="description" content={t("FAQ.META.DESCRIPTION")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <script
          dangerouslySetInnerHTML={{
            __html: FaqHeadMarkups(
              tenantDetails,
              typeof window === "undefined"
                ? process.env.TENANT_URL ?? ""
                : window.location.origin
            ),
          }}
          type="application/ld+json"
        />
      </Head>

      <main>
        <FAQLP />
      </main>
    </>
  );
};

export default FAQPage;
