import { USER_TYPE } from "@/constants/common.constants";
import { FAQ_DE, FAQ_EN } from "@/constants/easyReorder.constants";
import { getProducts, GetSOHomePageData } from "@/service/common.service";
import { FAQ_DATA } from "@/types/easyReorder.types";
import { HomePageDTO } from "@/types/home.types";
import { GetServerSideProps } from "next";
import { getToken } from "next-auth/jwt";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import { ITenantDetails } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";

interface EasyReorderProps {
  homePageData: HomePageDTO;
  language: string;
  contacts: any[];
  allEyeHealth: any[];
  faqData: FAQ_DATA[];
  tenantDetails: ITenantDetails;
}

const EasyReorderWrapper = dynamic(
  () => import("@/components/EasyReorder/index"),
  {
    ssr: true,
    loading: () => <></>,
  }
);

export default function EasyReorderPage({
  language,
  contacts,
  allEyeHealth,
  faqData,
  homePageData,
  tenantDetails,
}: EasyReorderProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>
          {t("EASY_REORDER_PAGE.META.TITLE").replace(
            "BRAND_NAME",
            tenantDetails.name
          )}
        </title>
        <meta
          name="description"
          content={t("EASY_REORDER_PAGE.META.DESCRIPTION")}
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <EasyReorderWrapper
        language={language}
        contacts={contacts}
        allEyeHealth={allEyeHealth}
        faqData={faqData}
        homePageData={homePageData}
      />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const session = await getToken({
      req: context.req,
      secret: process.env.NEXT_PUBLIC_SECRET,
    });
    const userType = ((session?.user as any)?.authData as any)?.userType;
    const cookie = context.req.cookies;
    const language =
      userType === USER_TYPE.ASSOCIATE ? "en" : cookie.language || "en";
    let apiFailed = false;
    let contacts = [];
    let allEyeHealth = [];
    let faqData = language === "en" ? FAQ_EN : FAQ_DE;
    let homePageData = null;

    try {
      const res = await GetSOHomePageData(language);
      homePageData = res.data.Result;
    } catch (err) {
      homePageData = {};
      apiFailed = true;
    }

    try {
      let products = await getProducts(
        1,
        12,
        true,
        undefined,
        true,
        `categoryPath:"EasyReorderPage>Contacts`
      );
      contacts = products?.data?.response?.products || [];
    } catch (err) {
      contacts = [];
      apiFailed = true;
    }

    try {
      let products = await getProducts(
        1,
        12,
        true,
        undefined,
        undefined,
        `categoryPath:"EasyReorderPage>AllEyeHealth"`
      );
      allEyeHealth = products?.data?.response?.products || [];
    } catch (err) {
      allEyeHealth = [];
      apiFailed = true;
    }

    return {
      props: {
        homePageData,
        apiFailed,
        language,
        contacts,
        allEyeHealth,
        faqData,
      },
    };
  } else {
    return { props: {} };
  }
};
