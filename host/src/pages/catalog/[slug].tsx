import React, { useEffect } from "react";
import Head from "next/head";
import { CATALOGS } from "@/constants/catalog.constants";
import { initiateFittingBox, removeFittingBox } from "@/utils/fittingbox.util";
import { ICatalogPage } from "../../types/catalog.types";
import { useOnResize } from "@/hooks/use-on-resize";
import { getSmallScreenBreakpoint } from "@/utils/common.utils";
import { getTenantDetails } from "@/utils/tenant.utils";
import Image from "next/image";
import { ProductCatalog } from "@/components/catalog/Catalog";

const Catalog = (props: any) => {
  useEffect(() => {
    if (props.pageData.isFrame) {
      initiateFittingBox();
      return () => {
        removeFittingBox();
      };
    }
  }, [props.pageData.isFrame]);

  const smallScreenBreakpoint = getSmallScreenBreakpoint();
  const isMobile = useOnResize({ breakpoint: smallScreenBreakpoint });
  const backgroundImage = props.pageData.banner
    ? isMobile
      ? `${props.pageData.banner.desktopImage}`
      : `${props.pageData.banner.mobileImage}`
    : "";

  return (
    <>
      <Head>
        <title>{props.pageData.meta.title}</title>
        <meta name="description" content={props.pageData.meta.description} />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="catalog_page">
        {props.pageData.banner ? (
          <>
            <div className="catalog_banner_section">
              <div>
                <Image
                  src={backgroundImage}
                  alt={props.pageData.banner.title}
                  layout="fill"
                  objectFit="cover"
                  priority
                  fetchPriority="high"
                />
              </div>
              <div className="banner_text_section">
                <div className="banner_title">
                  <h1
                    dangerouslySetInnerHTML={{
                      __html: props.pageData.banner.title,
                    }}
                  ></h1>
                  <br />
                  <p
                    dangerouslySetInnerHTML={{
                      __html: props.pageData.banner.description,
                    }}
                  ></p>
                </div>
              </div>
            </div>
          </>
        ) : null}
        <ProductCatalog pageData={props.pageData} key={props.pageData.query} />
      </div>
    </>
  );
};

export async function getServerSideProps(context: any) {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    let pageData: ICatalogPage | undefined;
    const catalogsData = CATALOGS();
    if (
      context.query &&
      context.query.slug &&
      catalogsData[context.query.slug]
    ) {
      pageData = catalogsData[context.query.slug];
    }
    return { props: { pageData: pageData ? pageData : null } }
  } else {
    return { props: {} };
  }
}

export default Catalog;
