import { ISpecial_Offer_Page } from "@/constants/specialOffersConstants";
import { GetServerSideProps } from "next";
import { useTranslation } from "react-i18next";
import dynamic from "next/dynamic";
import Head from "next/head";
import { ITenantDetails } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";
import oneStopEyeShopConstants from "@/constants/lpConstants/oneStopEyeShop.constants";

interface Props {
  pageData: ISpecial_Offer_Page;
}

const SpecialOffersComponent = dynamic(
  () => import("@/components/static/special-offers/special-offer/specialOffer"),
  {
    ssr: true,
  }
);

const ProductDetailPage = ({
  pageData,
  tenantDetails,
}: Props & {
  tenantDetails: ITenantDetails;
}) => {
  const { t } = useTranslation();

  const getPageMeta = (type: "title" | "description"): string => {
    let metaValue = "";
    const hasTranslation: boolean =
      pageData.meta[type].includes("LANDING_PAGE");

    if (!hasTranslation) metaValue = pageData.meta[type];
    else metaValue = t(pageData.meta[type]);

    if (type === "title") {
      metaValue += ` - ${tenantDetails.name}`;
    }

    if (metaValue.includes("###BRAND_NAME###")) {
      metaValue = metaValue.replaceAll("###BRAND_NAME###", tenantDetails.name);
    }

    return metaValue;
  };

  return (
    <>
      <Head>
        <title>{getPageMeta("title")}</title>
        <meta name="description" content={getPageMeta("description")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <SpecialOffersComponent data={pageData} />
      </main>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    return { props: { pageData: oneStopEyeShopConstants.page() } };
  } else {
    return { props: {} };
  }
};

export default ProductDetailPage;
