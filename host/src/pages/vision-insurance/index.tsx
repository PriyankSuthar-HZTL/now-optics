import React from "react";
import Head from "next/head";
import type { NextPage } from "next";
import { VisionInsurance } from "@/components/static/vision-insurance";
import { useTranslation } from "react-i18next";

const VisionInsurancePage: NextPage = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <>
            <Head>
                <title>{t(`VISION_INSURANCE.META.TITLE`)}</title>
                <meta
                    name="description"
                    content={t(`VISION_INSURANCE.META.DESCRIPTION`)}
                />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            <main>
                <VisionInsurance />
            </main>
        </>
    );
};

export default VisionInsurancePage;
