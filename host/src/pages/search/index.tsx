import dynamic from "next/dynamic";
import React from "react";
import Head from "next/head";
import CatalogSkeleton from "@/components/skeleton_loader/catalog/CatalogSkeleton";
import { isStantonOpticalDomain } from "@/utils/tenant.utils";
import { useTranslation } from "react-i18next";
import { CustomerProductSearchProps } from "@/types/customerProductSearch.types";

const ProductComponent = dynamic<CustomerProductSearchProps>(
    () => import("order/Search"),
    {
        ssr: false,
        loading: () => <CatalogSkeleton />,
    }
);

const Search = (props: any) => {
    const { t } = useTranslation();
    const isStantonOptical = isStantonOpticalDomain(props.tenantDetails);

    return (
        <>
            <Head>
                <title>
                    {isStantonOptical
                        ? t("PAGE_TITLE.HOME_PAGE")
                        : `Home - ${props.tenantDetails.name}`}
                </title>
                <meta
                    name="description"
                    content={
                        isStantonOptical
                            ? "We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
                            : `${props.tenantDetails.name}`
                    }
                />
                <meta name="keywords" content="" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <div>
                <ProductComponent />
            </div>
        </>
    );
};

export default Search;
