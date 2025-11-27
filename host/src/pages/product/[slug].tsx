import React, { FunctionComponent, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Head from "next/head";
import { GetServerSideProps } from "next";
import { GetProductSEO } from "@/service/seo.service";
import { ProductSEOData } from "@/types/seo.types";
import ProductDetailsSkeleton from "@/components/skeleton_loader/pdp/ProductDetailsSkeleton";
import {
  generateProductDescription,
  generateProductTitle,
  getProductSEOStructuredData,
} from "@/utils/seo.util";
import { ProductViewProps } from "@/types/order-common.types";
import { getToken } from "next-auth/jwt";
import PageNotFound404 from "../404";
import { initiateFittingBox, removeFittingBox } from "@/utils/fittingbox.util";
import { ITenantDetails, ITenantDetailsInCookies } from "@/types/tenant.types";
import { getTenantDetails } from "@/utils/tenant.utils";
import { getProductDetail } from "@/service/product-search.service";
import {
  // getDefaultStoreNumberFromLocalStorage(),
  USER_TYPE,
} from "@/constants/common.constants";
import { getDefaultStoreNumberFromLocalStorage } from "@/utils/common.utils";

const RemoteProductDetail = dynamic(() => import("order/ProductDetail"), {
  ssr: false,
  loading: () => <ProductDetailsSkeleton />,
}) as FunctionComponent<ProductViewProps>;

type Props = {
  title: string | null;
  description: string | null;
  schemaData: any;
  productNotFound: boolean;
  userType: string | null;
  tenantDetails: ITenantDetails;
    productDetails: any;
};

const ProductDetailPage = (props: Props) => {
  const router = useRouter();
  const { pid, requestId, sku } = router.query;

  useEffect(() => {
    initiateFittingBox();
    return () => {
      removeFittingBox();
    };
  }, []);

  return (
    <>
      <Head>
        <title>
          {props.title || `Product Details | ${props.tenantDetails.name}`}
        </title>
        <meta
          name="description"
          content={
            props.description ||
            "We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
          }
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {props.schemaData && (
          <script
            id="schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(props.schemaData),
            }}
          />
        )}
      </Head>
      {props.productNotFound ? (
        <PageNotFound404 />
      ) : (
        <RemoteProductDetail
          pid={pid as string}
          requestId={requestId as string}
          sku={sku as string}
          userType={props.userType as string}
          productDetails={props?.productDetails}
        />
      )}
    </>
  );
};

const getProductSEOData = async (
  id: string,
  tenantDetails: ITenantDetailsInCookies
) => {
  const resp = await GetProductSEO(id);
  const seoData = resp.data.Result as ProductSEOData;
  let title = generateProductTitle(seoData);
  let description = generateProductDescription(seoData);

  let schemaData = getProductSEOStructuredData(seoData, tenantDetails);

  return { title, description, schemaData };
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const slug = context.query.slug as string;
    let title;
    let description;
    let schemaData;
    let productNotFound = false;
    let userType = null;
     let productDetails = null;

    const session = await getToken({
      req: context.req,
      secret: process.env.NEXT_PUBLIC_SECRET,
    });
    userType = ((session?.user as any)?.authData as any)?.userType || null;
    try {
      const id = slug?.split("-")[0];
      const seoData = await getProductSEOData(id, tenantDetails);
      title = seoData?.title;
      description = seoData?.description;
      schemaData = seoData?.schemaData;
    } catch (err) {
      title = null;
      description = null;
      schemaData = null;
    }
    
  if (userType !== USER_TYPE.ASSOCIATE) {
    try {
      const id = slug?.split("-")[0];
      const resp = await getProductDetail(id, getDefaultStoreNumberFromLocalStorage());
      productDetails = resp?.data?.Result;
    } catch (err) {
      productDetails = null;
      productNotFound = true;
    }
  }

    return {
      props: { title, description, schemaData, productNotFound, userType, productDetails },
    };
  } else {
    return { props: {} };
  }
};

export default ProductDetailPage;
