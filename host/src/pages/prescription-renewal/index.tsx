import Head from "next/head";
import PrescriptionRenewal from "@/components/static/prescription-renewal/prescription-renewal";
import { GetServerSideProps } from "next";
import { getTenantDetails } from "@/utils/tenant.utils";
import { getToken } from "next-auth/jwt";
import { GetSOHomePageData } from "@/service/common.service";
import MeetStanSection from "@/components/home/meetStanSection/meetStanSection";

const Index = (
    { homePageData }: { homePageData: any },

) => {
  return (
    <>
      <Head>
        <title>Prescription Renewal </title>
        <meta
          name="description"
          content=""
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <PrescriptionRenewal />
        <div style={{ position: "relative" }}>
        <MeetStanSection pageData={homePageData?.MeetStanSection ?? []} />
        </div>
      </main>
    </>
  );
};

export default Index;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const session = await getToken({
      req: context.req,
      secret: process.env.NEXT_PUBLIC_SECRET,
    });
    let homePageData = null;
    let apiFailed = false;

    try {
      const res = await GetSOHomePageData("en");
      homePageData = res.data.Result;
    } catch (err) {
      homePageData = {};
      apiFailed = true;
    }

   

    

    return {
      props: {
        homePageData,
      },
    };
  } else {
    return { props: {} };
  }
};

