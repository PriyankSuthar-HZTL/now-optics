import { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import { useTranslation } from "react-i18next";

import {
  BopisLP,
  getFrames,
  FramesCarouselProps,
} from "@/components/static/bopis";
import { getTenantDetails } from "@/utils/tenant.utils";

interface Props extends FramesCarouselProps {}

const InStorePickupPage: NextPage<Props> = ({ frames }): JSX.Element => {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{t("BOPIS.METATITLE")}</title>
        <meta name="description" content={t("BOPIS.METADESCRIPTION")} />
      </Head>

      <main>
        <BopisLP {...{ frames }} />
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

export default InStorePickupPage;
