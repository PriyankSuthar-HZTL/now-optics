import OurGuarantee from "@/components/static/our-guarantee/OurGuarantee";
import Head from "next/head";
import { useTranslation } from "react-i18next";

const Index = () => {
    const { t } = useTranslation();

    return (
        <>
            <Head>
                <title>{t(`OUR_GUARANTEE.META.TITLE`)}</title>
                <meta
                    name="description"
                    content={t(`OUR_GUARANTEE.META.DESCRIPTION`)}
                />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <main>
                <OurGuarantee />
            </main>
        </>
    );
};

export default Index;
