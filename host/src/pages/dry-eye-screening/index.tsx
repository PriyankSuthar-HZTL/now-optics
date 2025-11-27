import { GetServerSideProps } from "next";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import { ITenantDetails } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";
import { GenericLandingPageProps } from "@/components/GenericLandingPage/GenericLandingPage";
import dryEyeScreeningConstant from "@/constants/lpConstants/dryEyeScreening.constant";

const GenericLandingPageWrapper = dynamic(
  () => import("@/components/GenericLandingPage/index"),
  {
    ssr: true,
    loading: () => <></>,
  }
);

export default function GenericLandingPage({
  language,
  tenantDetails,
  content,
}: GenericLandingPageProps & {
  tenantDetails: ITenantDetails;
}) {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>
          {t("DRY_EYE_SCREENING_PAGE.META.TITLE").replace(
            "BRAND_NAME",
            tenantDetails.name
          )}
        </title>
        <meta
          name="description"
          content={t("DRY_EYE_SCREENING_PAGE.META.DESCRIPTION")}
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <GenericLandingPageWrapper language={language} content={content} />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const cookie = context.req.cookies;
    const language = cookie.language || "en";
    const content: GenericLandingPageProps["content"] =
      dryEyeScreeningConstant.page(language);

    return {
      props: {
        language,
        content,
      },
    };
  } else {
    return { props: {} };
  }
};
