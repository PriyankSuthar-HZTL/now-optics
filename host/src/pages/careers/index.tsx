import React from "react";
import Careers from "@/components/static/careers/Careers";
import { NextPage } from "next";
import Head from "next/head";
import { useTranslation } from "react-i18next";

const Index: NextPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Head>
        <title>{t(`CAREERS.META.TITLE`)}</title>
        <meta name="description" content={t(`CAREERS.META.DESCRIPTION`)} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <Careers />
      </main>
    </>
  );
};

export default Index;
