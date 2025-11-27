import dynamic from "next/dynamic";
import CatalogSkeleton from "../skeleton_loader/catalog/CatalogSkeleton";
import React from "react";
import { getDetails } from "@/utils/getSessionData";
import { USER_TYPE } from "@/constants/common.constants";
import { useRouter } from "next/router";
import { commonUtilForGetAllFacets } from "@/service/common.service";
import { unbxdCategoryPathFilters, onlyContactLens } from "@root/order/src/constants/catalog.constants";
import { getProducts } from "@/service/product-search.service";

const CatalogComponent = dynamic<{ facets: any, catalogData: any, apiFailed: boolean }>(
    () => import("order/Products"),
    {
        ssr: false,
        loading: () => <CatalogSkeleton />,
    }
);

export const ProductCatalog = (props: { pageData: any }) => {
    const router = useRouter();

    const [productsResult, setProductsResult] = React.useState<any>(null);
    const [facetsResult, setFacetsResult] = React.useState<any>(null);
    const [apiFailed, setApiFailed] = React.useState<boolean>(false);
    const [userType, setUserType] = React.useState<string | null>(null);

    const getFacets = async () => {
        try {
            let query = props.pageData.query;

            if (userType !== USER_TYPE.ASSOCIATE) {
                query += "&filter=mIsWebEnabled_uFilter:true";
                if (props.pageData.isFrame) {
                    query += "&filter=isWebEnabled_uFilter:true";
                }
            }
            const result = await commonUtilForGetAllFacets(query);
            setFacetsResult(result.props.facets);
        } catch (err) {
            setFacetsResult(null);
            setApiFailed(true);
            console.log("Error while fetching Unbxd API: ", err);
        }
    }

    const getProductsData = async () => {
        try {
            let searchUrl = "";
            const pathName = `/catalog/${router.query.slug}`;
            const unbxdCategoryPath = unbxdCategoryPathFilters[pathName as keyof typeof unbxdCategoryPathFilters];
            const contactLensQuery = onlyContactLens[pathName as keyof typeof onlyContactLens];
            const isAgentUser = localStorage.getItem("isAgentUser");
            if (router.query && router.query.filter && typeof router.query.filter === "string") {
                searchUrl = `filter=${encodeURIComponent(router.query.filter)}`;
            } else if (router.query && router.query.filter && router.query.filter.length) {
                searchUrl = (router.query.filter as string[]).map((f: any) => `filter=${encodeURIComponent(f)}`).join('&');
            }
            const result = await getProducts(
                searchUrl,
                1,
                21,
                true,
                unbxdCategoryPath,
                contactLensQuery,
                userType,
                isAgentUser,
                pathName
            )
            setProductsResult({ ...result.data.response, unbxdRequestId: result.headers["unbxd-request-id"] });
        } catch (err) {
            setApiFailed(true);
            setProductsResult(null);
            console.log("Error while fetching Unbxd API: ", err);
        }
    }

    React.useEffect(() => {
        if (userType) {
            getFacets();
            getProductsData();
        }
    }, [userType]);

    React.useEffect(() => {
        getDetails().then((user) => {
            setUserType(user?.authData?.userType ? user?.authData?.userType : USER_TYPE.ANONYMOUS);
        }).catch(() => {
            setUserType(USER_TYPE.ANONYMOUS);
        });
    }, []);

    return <>
        {(facetsResult && productsResult) ? <CatalogComponent facets={facetsResult} catalogData={productsResult} apiFailed={apiFailed} /> : <CatalogSkeleton />}
    </>;
}