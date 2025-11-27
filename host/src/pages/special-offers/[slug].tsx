import {
  ISpecial_Offer_Page,
  SO_SPECIAL_OFFERS_PAGES,
} from "@/constants/specialOffersConstants";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import dynamic from "next/dynamic";
import Head from "next/head";
import { ITenantDetails } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";

interface Props {
  pageData: ISpecial_Offer_Page;
}

const SpecialOffersComponent = dynamic(
  () => import("@/components/static/special-offers/special-offer/specialOffer"),
  {
    ssr: true,
  }
);

const ReferAFriend = dynamic(
  () => import("@/components/static/refer-friend/ReferFriend"),
  {
    ssr: true,
  }
);

const BauschLombOffer = dynamic(
  () => import("@/components/static/bausch-lomb-offer/BauschLombOffer"),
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
  const router = useRouter();
  const slug = router.query.slug as string;

  if (slug === "refer-a-friend") {
    return (
      <>
        <Head>
          <title>
            {`${t("SPECIAL_OFFERS/REFER-A-FRIEND.META.TITLE")} - ${
              tenantDetails.name
            }`}
          </title>
          <meta
            name="description"
            content={`Share the gift of sight! Refer a friend and get a free pair of sunglasses at any ${tenantDetails.name} Store.`}
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <main>
          <ReferAFriend />
        </main>
      </>
    );
  } else if (slug == "bausch-lomb-ultra") {
    return (
      <>
        <Head>
          <title>
            {`Annual Supply of Bausch + Lomb Ultra - ${tenantDetails.name}`}
          </title>
          <meta
            name="description"
            content="Experience all-day comfort+ with Bausch + Lomb ULTRA® Monthly Contact Lenses. Ideal for every lifestyle and every event, you’ll enjoy a front-row view of lenses built to retain maximum levels of moisture."
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <main>
          <BauschLombOffer />
        </main>
      </>
    );
  }

  const getPageMeta = (type: "title" | "description"): string => {
    let metaValue = "";
    const hasTranslation: boolean =
      pageData.meta[type].includes("SPECIAL_OFFERS");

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
    const slug = (context?.params?.slug as string) || "";
    const response: ISpecial_Offer_Page | undefined =
      SO_SPECIAL_OFFERS_PAGES()[slug];

    if (!response) return { notFound: true };

    return { props: { pageData: response } };
  } else {
    return { props: {} };
  }
};

export default ProductDetailPage;
