import HomeSkeleton from "@/components/skeleton_loader/HomeSkeleton";
import { USER_TYPE } from "@/constants/common.constants";
import { GetSOHomePageData } from "@/service/common.service";
import { GetServerSideProps } from "next";
import { getToken } from "next-auth/jwt";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import { getTenantDetails, isStantonOpticalDomain } from "@/utils/tenant.utils";
import { ITenantDetails } from "@/types/tenant.types";

interface HomeProps {
  homePageData: any;
  language: string;
  tenantDetails: ITenantDetails;
}

const HomeComponent = dynamic(() => import("@/components/home/index"), {
  ssr: true,
  loading: () => <HomeSkeleton />,
});

const TenantComponent = dynamic(
  () => import("@/components/tenantHome/TenantHome"),
  {
    ssr: true,
    loading: () => <></>,
  }
);

export default function Home({
  homePageData,
  language,
  tenantDetails,
}: HomeProps) {
  const { t } = useTranslation();
  const isStantonOptical = isStantonOpticalDomain(tenantDetails);

  return (
    <>
      <Head>
        <title>
          {isStantonOptical
            ? t("PAGE_TITLE.HOME_PAGE")
            : `Home - ${tenantDetails.name}`}
        </title>
        <meta
          name="description"
          content={
            isStantonOptical
              ? "We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
              : `${tenantDetails.name}`
          }
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        {isStantonOptical ? (
          <HomeComponent
            homePageData={homePageData}
            incomingLang={language}
          />
        ) : (
          <TenantComponent homePageData={homePageData} />
        )}
      </div>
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
    let homePageData = null;
    let apiFailed = false;

    // Note: After getting tenant details checking if domain is for Stanton Optical,
    // then returning default HomeComponent else returning Tenant component.
    const isStantonOptical = isStantonOpticalDomain(tenantDetails);

    if (isStantonOptical) {
      try {
        const res = await GetSOHomePageData(language);
        homePageData = res.data.Result;
      } catch (err) {
        homePageData = {};
        apiFailed = true;
      }
    } else {
      try {
        // TO DO: Here the PhysiciansEyecareGroup is hardcoded at both backend and frontend.
        const res = await GetSOHomePageData("en", "PhysiciansEyecareGroup");
        homePageData = res.data.Result;
      } catch (err) {
        homePageData = {};
        apiFailed = true;
      }
    }

    return {
      props: {
        homePageData,
        apiFailed,
        language
      },
    };
  } else {
    return { props: {} };
  }
};
