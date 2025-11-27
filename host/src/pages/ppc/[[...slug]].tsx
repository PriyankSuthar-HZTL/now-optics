import PageNotFound404 from "../404";
import { BRAND } from "@/constants/common.constants";
import dynamic from "next/dynamic";
import { GetServerSideProps } from "next";
import { getTenantDetails } from "@/utils/tenant.utils";
import { GetAllDma, getDmaCode, GetPPCPageDescriptionData, PPCPageProps } from "@/service/ppc.service";
import Head from "next/head";

const PPCComponent = dynamic(() => import("@/components/static/ppc/Ppc"), {
    ssr: true,
}) as React.FunctionComponent<any>;

const PPCPage = (props: PPCPageProps) => {

    return (
        <>
            {(props.pageNotFound || !props.pageData) ? <PageNotFound404 /> : (
                <>
                    <Head>
                        <title>{props.pageData.Description.PageTitle}</title>
                        <meta name="description" content={props.pageData.Description.PageMetaDescription} />
                        <meta name="viewport" content="width=device-width, initial-scale=1" />
                    </Head>
                    <main>
                        <div id="ppc_page">
                            <PPCComponent data={props} />
                        </div>
                    </main>
                </>
            )}
        </>
    );
};

export default PPCPage;

export const getServerSideProps: GetServerSideProps = async (context) => {
    const tenantDetails = getTenantDetails(context.res);
    // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
    if (Object.keys(tenantDetails).length) {
        let brand = "", pageType = "", pageSubType = "", dma = "", dmaCode = "", pageData = null, dmaList = null, pageNotFound = false;
        if (context.query && context.query.slug) {
            dma = context.query.slug[0];
            pageType = context.query.slug[1];
            pageSubType = context.query.slug[2];
            brand = dma == "bowling-green" ? BRAND.MYEYELAB : tenantDetails.tenantCode;
        }
        try {
            let dmaRes = await GetAllDma();
            dmaList = dmaRes.data.Result;
            if (dmaList && getDmaCode(dma as string, dmaList)) {
                dmaCode = getDmaCode(dma as string, dmaList) as string;
                let pageRes = await GetPPCPageDescriptionData(tenantDetails.tenantCode as string, dmaCode as string, context.resolvedUrl.replace("/ppc/", "ppc/") as string);
                pageData = pageRes.data.Result;
            } else {
                pageNotFound = true;
                dmaList = null;
                pageData = null;
            }
        } catch {
            pageNotFound = true;
            dmaList = null;
            pageData = null;
        }

        return {
            props: { ppc: true, brand, dma, dmaCode, pageType, pageSubType, pageNotFound, pageData }
        };
    } else {
        return { props: {} };
    }
};
