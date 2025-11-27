import { FramesCarouselProps, getFrames } from "@/components/static/bopis";
import PupillaryDistance from "@/components/static/pupillary-distance/PupillaryDistance";
import { ITenantDetails } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";
import { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import { useTranslation } from "react-i18next";

interface Props extends FramesCarouselProps {}

const Index: NextPage<
  Props & {
    tenantDetails: ITenantDetails;
  }
> = ({ frames, tenantDetails }): JSX.Element => {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t(`PAGE_TITLE.PD_MEASUREMENT`)}</title>
        <meta
          name="description"
          content={`If you want to order glasses online from ${tenantDetails.name} you will need to know your Pupillary Distance. We will show you how to measure it here!`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <PupillaryDistance {...{ frames }} />
      </main>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const frames = await getFrames();
    return { props: { frames } };
  } else {
    return { props: {} };
  }
};

export default Index;
