import React from "react";
import useLanguageTranslation from "@root/host/src/hooks/useLanguageTranslation";
import TopHeader from "../Filters/topHeader/topHeader";
import SideBar from "../Filters/sidebar/sidebar";
import style from "./products.module.scss";
import ProductList from "./productList";
import ProductsSkeleton from "@/components/skeleton_loader/products/ProductsSkeleton";
import { AlertColor, Box } from "@mui/material";
import { VTOModal } from "@/components/vto/VTOModal";
import { FavoritesContextProvider } from "@/contexts/Favorites/FavoritesContext";
import { SnackBarProvider, useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { UserContextProvider } from "@/contexts/user/user.context";
import { VTOContextProvider } from "@/contexts/VTO/VTOContext";
import { unbxdCategoryPathFilters, onlyContactLens, getBreadcrumbUrl, getCatalogPageHeader } from "@/constants/catalog.constants";
import { getProducts } from "@/service/productSearch.view";
import { FacetsListProps, FilterDTO } from "@/types/ProductSearch.types";
import { generateCatalogPathName, traverseFilterQuery, buildUrlHelper, handleSpecialCharacter } from "@/utils/productSearch.utils";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE, USER_TYPE } from "@root/host/src/constants/common.constants";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { getGuestCartData, onSubmitScarabEvent, getPatientCartData } from "@root/host/src/utils/scarabController.utils";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import { useRouter } from "next/router";
import { useStore } from "@/action/action";
import { parseRangeString } from "@/utils/common.utils";
import { SelectedFilters } from "@/types/catalog.type";
import { generateCatagory, areArraysEqual, triggerGtmEvent } from "@/utils/catalog.utils";

const Products = (props: any) => {
  useLanguageTranslation();
  const router = useRouter();
  const { facets, catalogData } = props;
  const { showSnackBar } = useSnackBar();
  const initialLoad = React.useRef(true);
  const isFirstLoad = React.useRef(true);
  const prevProductIdsRef = React.useRef<string[]>([]);
  const pathName = generateCatalogPathName(router.pathname, router.query.slug as string);
  const unbxdCategoryPath = unbxdCategoryPathFilters[pathName as keyof typeof unbxdCategoryPathFilters];

  const isContactLens = pathName.includes("contacts");
  const isOtc =
    pathName.includes("all-eye-health-products") ||
    pathName.includes("vision-supplements") ||
    pathName.includes("eye-care-products") ||
    pathName.includes("computer-blue-light-filtering-glasses");

  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [facetsList, setFacetsList] = React.useState<FacetsListProps[]>([]);
  const [filtersValue, setFiltersValue] = React.useState<FilterDTO>({});
  const [selectedFilters, setSelectedFilters] = React.useState<SelectedFilters[]>([]);
  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(0);
  const [url, setUrl] = React.useState<string>("");
  const [sortField, setSortField] = React.useState<string>("");
  const [loading, setLoading] = React.useState(true);
  const [pageLoading, setPageLoading] = React.useState(false);
  const [userType, setUserType] = React.useState<string | null>(null);
  const { products, setProducts, setProductOnPage, resetProductOnPage } = useStore();

  const actionOnClearFilters = () => {
    const preselectedFilters: any = [];
    const filters: FilterDTO = {};
    for (let key in facets) {
      if (preselectedFilters !== null && preselectedFilters[key]) {
        filters[key] = preselectedFilters[key];
      } else filters[key] = [];
    }
    setFiltersValue(filters);
    setSelectedFilters([]);
  };

  const updatePriceValue = (key: string, filters: FilterDTO) => {
    if (filters[key] && filters[key].length) {
      const mappedData: number[] | string = parseRangeString(
        filters[key][0] as string
      );
      if (typeof mappedData === "string") {
        filters[key] = [mappedData];
      } else {
        filters[key] = [...mappedData];
      }
    }
    return filters;
  }

  const mapFacets = () => {
    let preselectedFilters: any = [];
    let list: FacetsListProps[] = [];
    let filters: FilterDTO = {};
    for (let key in facets) {
      list.push({ filterField: key, ...facets[key] });
      if (preselectedFilters !== null && preselectedFilters[key]) {
        filters[key] = preselectedFilters[key];
      } else filters[key] = [];
    }
    list = list.sort((a, b) => a.position - b.position);
    setFacetsList(list);
    /**
     *When we get filters in the query param we will traverse query param and set to filters
     *After traversing we will check the filters value and remove duplicates
     */
    if (router.query && router.query.filter && router.query.filter.length)
      traverseFilterQuery(router.query.filter as string[]).forEach(
        (filter: any) => {
          filters[Object.keys(filter)[0]] = [
            ...filters[Object.keys(filter)[0]],
            ...filter[Object.keys(filter)[0]],
          ].filter((value, index, self) => {
            return self.indexOf(value) === index;
          });
        }
      );

    setSelectedFilters(Object.entries(filters).flatMap(
      ([key, values]) => values.map(value => ({ keyName: key, value }))
    ));

    updatePriceValue("price", filters);
    updatePriceValue("ourPrice", filters);

    setFiltersValue(filters);

    let searchUrl = buildUrlHelper(filters, facets);
    setUrl(searchUrl);
    if (searchUrl) {
      isFirstLoad.current = true;
    }
  }

  const fetchFacets = () => {
    if (catalogData && catalogData.products && catalogData.products) {
      setLoading(false);
      setPageLoading(false);
      localStorage.setItem("unbxd-request-id", catalogData.unbxdRequestId);
      setProducts(catalogData.products);
      setProductOnPage(catalogData.products, `${page}`);
      setTotal(catalogData.numberOfProducts);
      triggerGtmEvent(catalogData.products);
    }
    mapFacets();
  };

  const fetchProducts = (url: string, page: number) => {
    let contactLensQuery = onlyContactLens[pathName as keyof typeof onlyContactLens];
    getProducts(
      url,
      page,
      21,
      true,
      unbxdCategoryPath,
      contactLensQuery,
      userType
    )
      .then((res: any) => {
        setLoading(false);
        setPageLoading(false);
        localStorage.setItem("unbxd-request-id", res?.headers["unbxd-request-id"]);
        setProductOnPage(res.data.response.products, `${page}`);
        if (page == 1) setProducts(res.data.response.products);
        else setProducts([...products, ...res.data.response.products]);
        setTotal(res.data.response.numberOfProducts);
        triggerGtmEvent(res?.data?.response?.products);
      })
      .catch(() => {
        setLoading(false);
        setPageLoading(false);
        showSnackBar(
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const buildUrl = () => {
    let url = buildUrlHelper(filtersValue, facets);
    url = handleSpecialCharacter(url);
    const routerQuery = Object.entries(router?.query)?.length > 0
      ? Object.entries(router?.query).reduce((query, [key, val]) => {
        return key !== "filter" ? `${query}&${key}=${val}` : query;
      }, "") : "";

    if (router?.query?.ParentOrderId) {
      router.push(`${pathName}${url ? "?" + url : ""}${routerQuery}`);
    } else {
      router.push(`${pathName}${url ? "?" + url : ""}`);
    }
    setUrl(url);
    setPage(1);
  };

  const getCurrentFilterUrl = () => {
    let url = buildUrlHelper(filtersValue, facets);
    return url;
  };

  const handleIncreasePageCount = () => {
    const toatlPage = Math.ceil(total / 21);

    if (products.length < total && page < toatlPage) {
      setPage((previousValue) => ++previousValue);
      isFirstLoad.current = false;
    }
  };

  const handleClickSortBy = (field: string) => {
    if (field === sortField) {
      setSortField("");
      return;
    }
    resetProductOnPage();
    setSortField(field);
    setPage(1);
  };

  const reloadOptionForClearOption = () => {
    let url = buildUrlHelper(filtersValue, facets);
    setUrl(url);
  };

  React.useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    let searchUrl = url;
    if (sortField) {
      searchUrl = `${searchUrl}&sort=${sortField}`;
    }
    if (page > 1) setPageLoading(true);

    fetchProducts(searchUrl, page);
  }, [url, page, sortField]);

  React.useEffect(() => {
    if (initialLoad.current) {
      resetProductOnPage();
      initialLoad.current = false;
    }
    getDetails()
      .then((user) => {
        setUserType(
          user?.authData?.userType
            ? user?.authData?.userType
            : USER_TYPE.ANONYMOUS
        );
      })
      .catch((err) => {
        setUserType(USER_TYPE.ANONYMOUS);
      });
  }, []);

  React.useEffect(() => {
    if (userType) {
      fetchFacets();
    }
  }, [userType]);

  React.useEffect(() => {
    getDetails().then(function (data) {
      if (!data) {
        getGuestCartData(router);
        const allCatagory = getBreadcrumbUrl(pathName);
        onSubmitScarabEvent(
          `category`,
          getBreadcrumbUrl(pathName)
            ? generateCatagory(allCatagory)
            : getCatalogPageHeader(pathName)
        );
      } else if (data.authData.userType === USER_TYPE.PATIENT) {
        getPatientCartData(data.authData, router);
        const allCatagory = getBreadcrumbUrl(pathName);
        onSubmitScarabEvent(
          `category`,
          getBreadcrumbUrl(pathName)
            ? generateCatagory(allCatagory)
            : getCatalogPageHeader(pathName)
        );
      }
    });
  }, [pathName]);

  // unbxdAnalytics
  React.useEffect(() => {
    let CategoryPayload = {
      page: `categoryPath:${unbxdCategoryPath}`,
      page_type: "BOOLEAN",
    };
    const Unbxd: IUnbxd | null = getUnbxd();
    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("categoryPage", CategoryPayload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  }, [pathName]);

  React.useEffect(() => {
    const currentProductIds: string[] = products.map(
      (product: any) => product?.id
    );

    const hasProductChanged = !areArraysEqual(
      prevProductIdsRef.current,
      currentProductIds
    );
    if (hasProductChanged && currentProductIds.length > 0 && !loading) {
      const ImpressionPayload = {
        page: `categoryPath:${unbxdCategoryPath}`,
        page_type: "BOOLEAN",
        pids_list: currentProductIds,
      };

      const Unbxd: IUnbxd | null = getUnbxd();
      if (Unbxd && typeof Unbxd.track === "function") {
        Unbxd.track("browse_impression", ImpressionPayload);
      } else {
        console.error("unbxdAnalytics.js is not loaded!");
      }
      prevProductIdsRef.current = currentProductIds;
    }
  }, [pathName && products]);

  return (
    <div className={style.productPageContainer}>
      <TopHeader
        filtersValue={filtersValue}
        setFilterOpen={(open) => setOpenDrawer(open)}
        filterOpen={openDrawer}
        total={total}
        page={page}
        rows={21}
        handleClickSortBy={handleClickSortBy}
        links={getBreadcrumbUrl(pathName)}
        title={getCatalogPageHeader(pathName)}
        sortField={sortField}
        actionOnClearFilters={actionOnClearFilters}
        setFiltersValue={setFiltersValue}
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
        facetsList={facetsList}
        loading={loading}
      />
      <Box className={style.productContainer}>
        <Box
          className={`${openDrawer ? style.filterDrawerOpen : style.filterDrawerClose
            } ${style.filterDrawer}`}
        >
          <SideBar
            lastUrl={url}
            buildCurrentUrl={getCurrentFilterUrl}
            setFilterOpen={(open) => setOpenDrawer(open)}
            filterOpen={openDrawer}
            facetsList={facetsList}
            filtersValue={filtersValue}
            setFiltersValue={setFiltersValue}
            buildUrl={buildUrl}
            actionOnClearFilters={actionOnClearFilters}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            reloadOptionForClearOption={reloadOptionForClearOption}
            setPage={setPage}
            setProductLoading={() => {
              setLoading(true);
            }}
          />
        </Box>
        <Box
          className={
            openDrawer ? style.productListShort : style.productListWide
          }
        >
          {!loading && (
            <ProductList
              total={total}
              handleIncreasePageCount={handleIncreasePageCount}
              filterOpen={openDrawer}
              loading={pageLoading}
            />
          )}
          {loading && (
            <ProductsSkeleton
              length={9}
              variant={isContactLens || isOtc ? "cl" : "sg"}
            />
          )}
        </Box>
      </Box>
    </div>
  );
};

const index = (props: { facets: any, catalogData: any, apiFailed: boolean }) => {
  const router = useRouter();
  React.useEffect(() => {
    if (props.apiFailed) router.push("/404");
  }, [props.apiFailed]);

  return (
    <>
      <SnackBarProvider>
        <UserContextProvider>
          <FavoritesContextProvider>
            <VTOContextProvider>
              {!props.apiFailed ? <Products key={props.catalogData?.unbxdRequestId} facets={props.facets} catalogData={props.catalogData} /> : null}
              <VTOModal />
            </VTOContextProvider>
          </FavoritesContextProvider>
        </UserContextProvider>
      </SnackBarProvider>
    </>
  );
};

export default index;
