import React from "react";
import Image from "next/image";
import style from "./search.module.scss";
import Frame from "../products/frame/frame";
import Contact from "../products/contact/contact";
import locationIcon from "../../../../../assets/Images/icons/location.svg";
import phoneIcon from "../../../../../assets/Images/icons/phone.svg";
import bestOfersIcon from "../../../../../assets/Images/icons/star.svg";
import faqIcon from "../../../../../assets/Images/icons/chat.svg";
import IconSVG from "@root/host/src/components/iconsvg/IconSVG";
import ProductsSkeleton from "@/components/skeleton_loader/products/ProductsSkeleton";
import CatalogSkeleton from "@/components/skeleton_loader/catalog/CatalogSkeleton";
import { VTOModal } from "@/components/vto/VTOModal";
import { FavoritesContextProvider } from "@/contexts/Favorites/FavoritesContext";
import { UserContextProvider } from "@/contexts/user/user.context";
import { VTOContextProvider } from "@/contexts/VTO/VTOContext";
import { Box, Button } from "@mui/material";
import { useStore } from "@/action/action";
import { FramesItemProvider } from "@/contexts/Frames/frameContext";
import { useFrameHoverOnResize } from "@/hooks/useFrameHoverOnResize";
import { GetAllProductAutoSuggestData, GetAllProductSearchData } from "@root/host/src/service/search.service";
import { useRouter } from "next/router";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";
import { CustomerProductSearchProps } from "@root/host/src/types/customerProductSearch.types";
import { SO_DEFAULT_STORE_CONTACT_NUMBER } from "@root/host/src/constants/common.constants";
import { unformatPhoneNumber } from "@root/host/src/utils/common.utils";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";

const callPath = `tel:${unformatPhoneNumber(SO_DEFAULT_STORE_CONTACT_NUMBER)}`;

const Search = React.memo((props: CustomerProductSearchProps) => {
    const router = useRouter();
    const isFirstLoad = React.useRef(true);
    const doUseHoverBasedOnResize = useFrameHoverOnResize();
    const { loading, products, setProducts, setProductOnPage, autoSuggest, setLoading, setAutoSuggest, setTotalProductCount, totalProductCount, resetProductOnPage, closeDrawer, setCloseDrawer } = useStore();
    const [pageLoading, setPageLoading] = React.useState(false);
    const [page, setPage] = React.useState(1);

    const handleIncreasePageCount = () => {
        const totalPage = Math.ceil(totalProductCount / 21);
        if (products.length < totalProductCount && page < totalPage) {
            setPage((previousValue) => ++previousValue);
            isFirstLoad.current = false;
        }
    };

    const showLoadMoreButton = () => {
        return products && products.length > 0 && totalProductCount > products.length;
    };

    const fetchProducts = () => {
        GetAllProductSearchData(props.searchTerm as string, page)
            .then((res: any) => {
                setPageLoading(false);
                setProductOnPage(res.data.response.products, `${page}`);
                setProducts([
                    ...(page === 1 ? [] : products),
                    ...res.data.response.products
                ]);
                setTotalProductCount(res.data.response.numberOfProducts);
            })
            .catch(() => {
                setPageLoading(false);
            });
    }

    const getMappedData = (product: any) => {
        const isFrame = product.productgroup == "FR";
        const isContactLens = product.productgroup == "CL";
        const isOtc = !isFrame && !isContactLens;
        const mappedProduct = {
            uniqueId: product.uniqueId,
            variants: product.variants
                .map((variant: any) => ({
                    ...variant,
                    color: variant.vColor?.[0] ?? "",
                    images: variant.images ? JSON.parse(variant.images) : [],
                }))
                .sort((a: any, b: any) => a.vDisplaySequence - b.vDisplaySequence),
        };
        return { isFrame, isContactLens, isOtc, mappedProduct };
    }

    const handleRedirect = (path?: string, drawerOpen?: boolean) => {
        if (props.resetSearch) {
            props.resetSearch();
        }
        if (props.closeDrawer && !drawerOpen) {
            props.closeDrawer((path && path != callPath) ? false : true);
        }
        if (path && path !== "*") {
            router.push(path);
        }
    }

    React.useEffect(() => {
        if (props.closeDrawer && closeDrawer) {
            props.closeDrawer(false);
            setCloseDrawer(false);
        }
    }, [closeDrawer]);

    React.useEffect(() => {
        if (props.searchResult) {
            resetProductOnPage();
            setProducts(props.searchResult.products);
            setProductOnPage(props.searchResult.products, `${1}`);
            setTotalProductCount(props.searchResult.numberOfProducts);
            if (props.searchResult && props.searchResult.redirect && props.searchResult.redirect.value) {
                setCloseDrawer(true);
                const url = new URL(props.searchResult.redirect.value);
                handleRedirect(url.href.replace(url.origin, ""));
            }
            setLoading(false);
        }
    }, [props.searchResult]);

    React.useEffect(() => {
        if (props.autoSuggestResult) {
            setAutoSuggest(props.autoSuggestResult || []);
        }
    }, [props.autoSuggestResult]);

    React.useEffect(() => {
        if (isFirstLoad.current) {
            isFirstLoad.current = false;
            return;
        }
        if (page > 1) {
            setPageLoading(true);
            fetchProducts();
        }
    }, [page]);

    return (
        <>
            {loading ? <CatalogSkeleton /> : <Box className={`${style.productPageContainer} ${props.isInsideDrawer ? style.insideDrawer : ""}`}>
                {autoSuggest && autoSuggest.length > 0 &&
                    <Box className={style.headerContainer}>
                        {autoSuggest.map((item, index) => (
                            <Box key={index} className={style.chip}
                                onClick={() => handleRedirect("/search?q=" + item, true)}>
                                {item}
                            </Box>
                        ))}
                    </Box>}
                <Box className={style.productContainer}>
                    <Box className={style.productListWide}>
                        <Box className={style.list}>
                            {products && products.length != 0 && products.map((product: any, index: number) => {
                                const { isFrame, isContactLens, isOtc, mappedProduct } = getMappedData(product);
                                return (
                                    <FramesItemProvider
                                        key={mappedProduct.uniqueId + index}
                                        {...{ doUseHoverBasedOnResize: isFrame ? doUseHoverBasedOnResize : false, product: mappedProduct }}
                                    >
                                        {isFrame && <Frame handleRedirect={handleRedirect} filterOpen={false}></Frame>}
                                        {(isContactLens || isOtc) && <Contact handleRedirect={handleRedirect} data={product} {...{ isContactLens, isOtc }} />}
                                    </FramesItemProvider>
                                );
                            })}
                        </Box>
                        {pageLoading && <ProductsSkeleton length={3} variant="cl" />}
                        {showLoadMoreButton() &&
                            <Box className={style.loadMoreWrapper}>
                                <Button onClick={handleIncreasePageCount} className={style.loadMore}>
                                    <span>Load more</span>
                                    <IconSVG
                                        width="13"
                                        height="14"
                                        viewBox="0 0 13 14"
                                        fill="var(--secondary-text)"
                                        stroke="var(--secondary-text)"
                                        name="load_plus"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </Button>
                            </Box>}
                        {(!products || products.length === 0) &&
                            <>
                                {(props.searchTerm && !props.searchResult?.redirect) &&
                                    <Box className={style.noRecordFoundMessage}>
                                        <span className={style.searchterm}>You searched for '{props.searchTerm}'</span><br />
                                        <span className={style.norecord}>We couldn't find any results for that search. Please rephrase or choose from the options below.</span>
                                    </Box>}
                                <Box className={style.bannerSection}>
                                    <Box className={style.bannerSection1}>
                                        <Box className={style.fullWidthBanner}>
                                            <Image onClick={() => handleRedirect("/special-offers/50-off-frames-lenses/")} src={ImageUrlConstants.PRODUCT_SEARCH.BANNER_1} alt="" height={100} width={100} />
                                        </Box>
                                        <Box className={style.halfWidthBanner}>
                                            <Image onClick={() => handleRedirect("/catalog/eyeglasses/?&filter=vColorGroup_uFilter:Brown")} src={ImageUrlConstants.PRODUCT_SEARCH.BANNER_2} alt="" height={100} width={100} />
                                            <Image onClick={() => handleRedirect("/catalog/sunglasses/")} src={ImageUrlConstants.PRODUCT_SEARCH.BANNER_3} alt="" height={100} width={100} />
                                        </Box>
                                    </Box>
                                    <Box className={style.bannerSection2}>
                                        <Box onClick={() => handleRedirect("/catalog/contacts/")} className={style.img} style={{ backgroundImage: `url(${ImageUrlConstants.PRODUCT_SEARCH.BANNER_4})` }} />
                                    </Box>
                                </Box>
                            </>}
                    </Box>
                    <Box className={style.searchResultDivider}>
                        <Box className={style.title}>Most Searched</Box>
                        <Box className={style.optionContainer}>
                            <Box className={style.option} onClick={() => handleRedirect("/catalog/best-seller-glasses/")}>Best Sellers</Box>
                            <Box className={style.option} onClick={() => handleRedirect("/catalog/eyeglasses-plastic-frames/")}>Plastic Frames</Box>
                            <Box className={style.option} onClick={() => handleRedirect("/catalog/sunglasses/")}>Sunglasses</Box>
                            <Box className={style.option} onClick={() => handleRedirect("/catalog/eyeglasses-under-50/")}>Frames Under $50</Box>
                        </Box>
                        <Box className={style.title}>Eye Care Help</Box>
                        <Box className={style.optionContainer}>
                            <Box className={style.buttonContainer}>
                                <Box className={style.button} onClick={() => handleRedirect("/schedule-exam")}>
                                    <Image className={style.icon} src={locationIcon} alt="" width={16} height={16} />
                                    <span>Find a Store</span>
                                </Box>
                                <Box className={style.button} onClick={() => handleRedirect(callPath)}>
                                    <Image className={style.icon} src={phoneIcon} alt="" width={16} height={16} />
                                    <span>Contact Us</span>
                                </Box>
                            </Box>
                            <Box className={style.buttonContainer}>
                                <Box className={style.button} onClick={() => handleRedirect("/special-offers/")}>
                                    <Image className={style.icon} src={bestOfersIcon} alt="" width={16} height={16} />
                                    <span>Best Offers</span>
                                </Box>
                                <Box className={style.button} onClick={() => handleRedirect("/faq/")}>
                                    <Image className={style.icon} src={faqIcon} alt="" width={16} height={16} />
                                    <span>FAQs</span>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    <Box className={style.mobileBanner} onClick={() => handleRedirect("/special-offers/50-off-frames-lenses/")}>
                        <Image src={ImageUrlConstants.PRODUCT_SEARCH.BANNER_1} alt="" height={162} width={100} />
                    </Box>
                </Box>
            </Box >}
        </>
    );
});

const index = React.memo((props: CustomerProductSearchProps) => {
    const router = useRouter();
    const { setLoading } = useStore();
    const [searchTerm, setSearchTerm] = React.useState<string>("");
    const [searchData, setSearchData] = React.useState<any>({ products: [], numberOfProducts: 0 });
    const [autoSuggestData, setAutoSuggestData] = React.useState<string[]>([]);

    const unbxdAnalytics = (query: string) => {
        var payload = { query }
        const Unbxd: IUnbxd | null = getUnbxd();
        if (Unbxd && typeof Unbxd.track === "function") {
            Unbxd.track('search', payload);
        } else {
            console.error("unbxdAnalytics.js is not loaded!");
        }
    };

    const fetchData = async () => {
        if (searchTerm) {
            try {
                setLoading(true);
                const searchResult = await GetAllProductSearchData(searchTerm, 1, 21);
                unbxdAnalytics(searchTerm);
                setSearchData({ ...searchResult.data.response, redirect: searchResult.data.redirect || null });
            } catch (error) {
                setLoading(false);
                setSearchData({ products: [], numberOfProducts: 0 });
                console.log("Error while fetching Unbxd API: ", error);
            }
            try {
                const autoSuggestResult = await GetAllProductAutoSuggestData(searchTerm);
                const fillteredResult = autoSuggestResult.data.response.products
                    .filter((product: any) => (product.doctype && product.doctype != "POPULAR_PRODUCTS") && product.autosuggest.toLowerCase() != searchTerm.toLowerCase()) || [];
                const promotedSuggestion = fillteredResult.filter((product: any) => product.doctype == "PROMOTED_SUGGESTIONS" && product.autosuggest.toLowerCase() != searchTerm.toLowerCase()) || [];
                const keywordSuggestion = fillteredResult.filter((product: any) => product.doctype == "KEYWORD_SUGGESTIONS" && product.autosuggest.toLowerCase() != searchTerm.toLowerCase()) || [];
                const otherSuggestion = fillteredResult.filter((product: any) => (product.doctype != "PROMOTED_SUGGESTIONS" && product.doctype != "KEYWORD_SUGGESTIONS") && product.autosuggest.toLowerCase() != searchTerm.toLowerCase()) || [];
                const finalValues = [...promotedSuggestion, ...keywordSuggestion, ...otherSuggestion];
                setAutoSuggestData(finalValues.map((product: any) => { return product.autosuggest }));
            } catch (error) {
                setAutoSuggestData([]);
                console.log("Error while fetching Unbxd API: ", error);
            }
        }
    }

    React.useEffect(() => {
        if (!props.isInsideDrawer) {
            fetchData();
        }
    }, [searchTerm])

    React.useEffect(() => {
        setSearchTerm(router.query.q as string || "");
    }, [router.query])

    return (
        <UserContextProvider>
            <FavoritesContextProvider>
                <VTOContextProvider>
                    <Search searchResult={searchData} searchTerm={searchTerm} autoSuggestResult={autoSuggestData} isInsideDrawer={props.isInsideDrawer} closeDrawer={props.closeDrawer} resetSearch={props.resetSearch} />
                    <VTOModal />
                </VTOContextProvider>
            </FavoritesContextProvider>
        </UserContextProvider>
    );
});

export default index;
