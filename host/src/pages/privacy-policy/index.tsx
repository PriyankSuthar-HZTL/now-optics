import PrivacyPolicy from "@/components/static/privacy-policy/PrivacyPolicy";
import { GetPrivacyPolicyData } from "@/service/privacyPolicy.service";
import { GetServerSideProps } from "next";
import Head from "next/head";
import { useTranslation } from 'react-i18next';

const Index = (props: { data: string }) => {
    const { t } = useTranslation();
    return (
        <>
            <Head>
                <title>{t(`PAGE_TITLE.PRIVACY_POLICY`)}</title>
                <meta name="description" content="Our privacy policies explain how we collect, use, and protect your information. We encourage you to read the policies by scrolling through the page." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />

            </Head>
            <main>
                <PrivacyPolicy data={props.data} />
            </main>
        </>
    );
};

export default Index;

export const getServerSideProps: GetServerSideProps = async (context) => {
    const cookie = context.req.cookies;
    const language = cookie.language || "en";
    let response = { data: "" };
    try {
        response = await GetPrivacyPolicyData(language == 'de' ? "es-ES" : "en-US");
    } catch (err) { }

    return {
        props: { data: response.data }
    };
};