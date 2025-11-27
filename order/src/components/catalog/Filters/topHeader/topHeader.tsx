import {
  Box,
  Button,
  IconButton,
  Skeleton,
  useMediaQuery,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import i18n from "@root/host/src/language/i18n";
import style from "./topHeader.module.scss";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import {
  isContactLense,
  isSunglassesOrEyeGlasses,
} from "@root/host/src/utils/common.utils";
import { useRouter } from "next/router";
import { FilterDTO } from "@/types/ProductSearch.types";
import { TopHeaderProps } from "@/types/catalog.type";
import Sort from "./sort/sort";
import CatalogPOF from "./catalogPOF/catalogPOF";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@/hooks/useStore";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { getPriceRangeText } from "@/utils/common.utils";
import { ContactBrandFilter } from "@root/host/src/constants/contactLensBrand.constant";
import Image from "next/image";
import BreadCrumb_Skeleton from "@/components/skeleton_loader/BreadCrumb/BreadCrumb_Skeleton";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
  loading: () => <BreadCrumb_Skeleton />,
}) as FunctionComponent<BreadcrumbProps>;

const TopHeader = (props: TopHeaderProps) => {
  const {
    setFilterOpen,
    filterOpen,
    total,
    title,
    links,
    handleClickSortBy,
    sortField,
    setFiltersValue,
    filtersValue,
    actionOnClearFilters,
    facetsList,
    loading,
    selectedFilters,
    setSelectedFilters,
  } = props;
  const router = useRouter();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [userType, setUserType] = useState<string | undefined>();
  const [getAddPofModalOpen, setAddPofModalOpen] = useState<boolean>(false);
  const [selectedPatient, setSelectedPatient] =
    useState<selectPatientDataTypes | null>(null);
  const [showPatientAssociateModal, setShowPatientAssociateModal] =
    useState<boolean>(false);

  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);

  useEffect(() => {
    getDetails().then((data) => {
      setUserType(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }, []);

  const isMobile = useMediaQuery("(max-width:600px)");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isMobile && anchorEl) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const removeFilter = (key: string, valueToRemove: string) => {
    if (Array.isArray(filtersValue[key])) {
      const filteredValue: any = filtersValue[key].filter(
        (item) => item !== valueToRemove
      );
      setFiltersValue({ ...filtersValue, [key]: filteredValue });

      const matchedIndex = selectedFilters.findIndex(
        (filter) => filter.keyName === key && filter.value === valueToRemove
      );
      if (matchedIndex !== -1) {
        const updatedFilters = [...selectedFilters];
        updatedFilters.splice(matchedIndex, 1);
        setSelectedFilters(updatedFilters);
      }
    }
  };

  const removePriceFilter = (key: string) => {
    setFiltersValue({ ...filtersValue, [key]: [] });

    const matchedIndex = selectedFilters.findIndex(
      (filter) => filter.keyName === key
    );
    if (matchedIndex !== -1) {
      const updatedFilters = [...selectedFilters];
      updatedFilters.splice(matchedIndex, 1);
      setSelectedFilters(updatedFilters);
    }
  };

  const hasAnyData = Object.values(filtersValue).some((arr) => arr.length > 0);

  const handleContactBrandFilterClick = (value: string) => {
    const keyName = "brand_uFilter";
    const updatedFilters = [...selectedFilters];

    const filters = JSON.parse(JSON.stringify(filtersValue));
    if (filters[keyName].includes(value)) {
      filters[keyName] = filters[keyName].filter(
        (item: string) => item.toString() !== value.toString()
      );
      const matchedIndex = updatedFilters.findIndex(
        (filter) => filter.keyName === keyName && filter.value === value
      );
      if (matchedIndex !== -1) {
        updatedFilters.splice(matchedIndex, 1);
        setSelectedFilters(updatedFilters);
      }
    } else {
      filters[keyName].push(value);
      updatedFilters.unshift({ keyName, value });
      setSelectedFilters(updatedFilters);
    }
    setFiltersValue(filters);
  };

  const getSelectedBrandFilter = () => {
    return filtersValue["brand_uFilter"];
  };

  return (
    <>
      <Breadcrumb links={links} />
      <CatalogPOF
        getAddPofModalOpen={getAddPofModalOpen}
        setAddPofModalOpen={setAddPofModalOpen}
        selectedPatient={selectedPatient}
        setSelectedPatient={setSelectedPatient}
        showPatientAssociateModal={showPatientAssociateModal}
        setShowPatientAssociateModal={setShowPatientAssociateModal}
      />
      {!isContactLense(router) ? (
        <Box className={style.headerContainer}>
          <Box
            className={`${style.titleContainer} ${
              hasAnyData ? style.hasData : ""
            }`}
          >
            <Box
              component="h1"
              className={`${style.pageTitle} ${
                filterOpen ? style.filterOpen : ""
              }`}
            >
              {title}
            </Box>
            {hasAnyData && (
              <Box className={style.selectedFilterContainer}>
                <Box className={style.selectedFilter}>
                  {selectedFilters.map((filter) => {
                    if (
                      (filter.keyName == "price" ||
                        filter.keyName == "ourPrice") &&
                      filtersValue[filter.keyName].length > 0
                    ) {
                      return (
                        <Box
                          className={style.selectedFilterItem}
                          key={`${filter.keyName}-${
                            filtersValue[filter.keyName][0]
                          }-${filtersValue[filter.keyName][0]}`}
                        >
                          {getPriceRangeText(
                            filtersValue[filter.keyName][1] as number
                          )}
                          <div
                            onClick={() =>
                              removePriceFilter(filter.keyName as string)
                            }
                            className={style.clearFilterIcon}
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                removePriceFilter(filter.keyName as string);
                              }
                            }}
                            role="button"
                            aria-label={"clear price filter"}
                          >
                            <IconSVG
                              width="16"
                              height="15"
                              viewBox="0 0 16 15"
                              fill="none"
                              stroke="var(--secondary-text)"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              name="cross_circle"
                              className={style.clearFilter}
                            />
                          </div>
                        </Box>
                      );
                    } else if (
                      filter.keyName ==
                        "mIsEligibleForSameDayService_uFilter" &&
                      filtersValue[filter.keyName].length > 0
                    ) {
                      return (
                        <Box
                          className={style.selectedFilterItem}
                          key={`${filter.keyName}-${
                            filtersValue[filter.keyName][0]
                          }-${filtersValue[filter.keyName][0]}`}
                        >
                          Same Day Pickup
                          <div
                            onClick={() =>
                              removeFilter(
                                filter.keyName as string,
                                "true" as string
                              )
                            }
                            className={style.clearFilterIcon}
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                removeFilter(
                                  filter.keyName as string,
                                  "true" as string
                                );
                              }
                            }}
                            role="button"
                            aria-label={"clear same day pickup filter"}
                          >
                            <IconSVG
                              width="16"
                              height="15"
                              viewBox="0 0 16 15"
                              fill="none"
                              stroke="var(--secondary-text)"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              name="cross_circle"
                              className={style.clearFilter}
                            />
                          </div>
                        </Box>
                      );
                    } else {
                      return (
                        <Box
                          className={style.selectedFilterItem}
                          key={`${filter.keyName}-${filter.value}`}
                        >
                          {filter.value}
                          <div
                            onClick={() =>
                              removeFilter(
                                filter.keyName as string,
                                filter.value as string
                              )
                            }
                            className={style.clearFilterIcon}
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                removeFilter(
                                  filter.keyName as string,
                                  filter.value as string
                                );
                              }
                            }}
                            role="button"
                            aria-label={`clear filter for ${filter.value}`}
                          >
                            <IconSVG
                              width="16"
                              height="15"
                              viewBox="0 0 16 15"
                              fill="none"
                              stroke="var(--secondary-text)"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              name="cross_circle"
                              className={style.clearFilter}
                            />
                          </div>
                        </Box>
                      );
                    }
                  })}
                  <Box
                    className={style.clearAllFilterDesktop}
                    onClick={actionOnClearFilters}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        actionOnClearFilters();
                      }
                    }}
                    role="button"
                    aria-label={i18n.t("PRODUCTS.CLEAR_ALL")}
                  >
                    {i18n.t("PRODUCTS.CLEAR_ALL")}
                  </Box>
                </Box>
                <Box
                  className={style.clearAllFilterMobile}
                  onClick={actionOnClearFilters}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      actionOnClearFilters();
                    }
                  }}
                  role="button"
                  aria-label={i18n.t("PRODUCTS.CLEAR_ALL")}
                >
                  {i18n.t("PRODUCTS.CLEAR_ALL")}
                </Box>
              </Box>
            )}
            <Box className={style.headerActions}>
              {isSunglassesOrEyeGlasses(router) &&
              userType === USER_TYPE.ASSOCIATE &&
              !isAgent &&
              !isCDC ? (
                <Button
                  className={style.addPOFButton}
                  onClick={() => {
                    localStorage.removeItem("viewProductData");
                    localStorage.removeItem("pofFrameData");
                    localStorage.removeItem("POFFrameVariantId");
                    if (
                      userType === USER_TYPE.ASSOCIATE &&
                      typeof window !== "undefined" &&
                      JSON.parse(
                        localStorage.getItem("CurrentSelectedPatient") as string
                      )?.Id &&
                      localStorage.getItem("isContinueShopping") === "true"
                    ) {
                      setAddPofModalOpen(true);
                      setSelectedPatient(
                        JSON.parse(
                          localStorage.getItem(
                            "CurrentSelectedPatient"
                          ) as string
                        )
                      );
                    } else {
                      setShowPatientAssociateModal(true);
                    }
                  }}
                >
                  {i18n.t("PRODUCTS.PATIENT_OWNED_FRAME")}
                </Button>
              ) : null}
              {facetsList && facetsList.length > 0 && (
                <IconButton
                  className={`${style.actionBtn} ${
                    filterOpen ? style.activeBtn : ""
                  }`}
                  onClick={() => setFilterOpen(!filterOpen)}
                >
                  <IconSVG
                    width="14"
                    height="15"
                    viewBox="0 0 14 15"
                    fill="none"
                    fillP="#000000"
                    name="product_filter"
                  />
                  <Box>&nbsp; {i18n.t("PRODUCTS.FILTER")}</Box>
                </IconButton>
              )}
              <IconButton
                className={`${style.actionBtn} ${
                  anchorEl ? style.activeBtn : ""
                }`}
                onClick={handleClick}
              >
                <IconSVG
                  width="14"
                  height="17"
                  viewBox="0 0 14 17"
                  fill="none"
                  fillP="#000000"
                  name="product_sort"
                />
                <Box>&nbsp; {i18n.t("PRODUCTS.SORT")}</Box>
              </IconButton>
              {!isMobile && open && (
                <Sort
                  anchorEl={anchorEl}
                  open={open}
                  handleClose={handleClose}
                  handleClickSortBy={handleClickSortBy}
                  sortField={sortField}
                  isContactLense={isContactLense(router)}
                />
              )}
              {isMobile && (
                <Sort
                  anchorEl={anchorEl}
                  open={open}
                  handleClose={handleClose}
                  handleClickSortBy={handleClickSortBy}
                  sortField={sortField}
                  isContactLense={isContactLense(router)}
                />
              )}
            </Box>
          </Box>

          <Box className={style.pageInfoSection}>
            {!loading ? (
              <Box className={style.pageInfo}>{total} items</Box>
            ) : (
              <Skeleton variant="text" height={25} width={65} />
            )}
          </Box>
        </Box>
      ) : (
        <Box className={style.headerContainer}>
          <Box
            className={`${style.titleContainer} ${
              style.contactTitleContainer
            } ${hasAnyData ? style.hasData : ""}`}
          >
            <Box className={style.contactHeader}>
              <Box
                component="h1"
                className={`${style.pageTitle} ${
                  filterOpen ? style.filterOpen : ""
                }`}
              >
                {title}
              </Box>
              <Box className={style.pageInfoSection}>
                {!loading ? (
                  <Box className={style.pageInfo}>{total} items</Box>
                ) : (
                  <Skeleton variant="text" height={25} width={65} />
                )}
              </Box>
            </Box>
            <Box className={style.contactHeaderActions}>
              <Box className={style.contactBrandFilter}>
                {ContactBrandFilter.map((item) => (
                  <Box
                    key={item.brand}
                    className={`${style.contactBrandItem} ${
                      getSelectedBrandFilter() &&
                      getSelectedBrandFilter().includes(item.brand as never)
                        ? style.active
                        : ""
                    }`}
                    onClick={() => handleContactBrandFilterClick(item.brand)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        handleContactBrandFilterClick(item.brand);
                      }
                    }}
                    role="button"
                    aria-label={item.label}
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      width={64}
                      height={22}
                    />
                  </Box>
                ))}
              </Box>
              {hasAnyData && (
                <Box className={style.selectedFilterContainer}>
                  <Box className={style.selectedFilter}>
                    {(Object.keys(filtersValue) as Array<keyof FilterDTO>).map(
                      (key) => {
                        if (
                          (key == "price" || key == "ourPrice") &&
                          filtersValue[key].length > 0
                        ) {
                          return (
                            <Box
                              className={style.selectedFilterItem}
                              key={`${key}-${filtersValue[key][0]}-${filtersValue[key][0]}`}
                            >
                              {getPriceRangeText(
                                filtersValue[key][1] as number
                              )}
                              <div
                                onClick={() => removePriceFilter(key)}
                                className={style.clearFilterIcon}
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    removePriceFilter(key);
                                  }
                                }}
                                role="button"
                                aria-label={"clear price filter"}
                              >
                                <IconSVG
                                  width="16"
                                  height="15"
                                  viewBox="0 0 16 15"
                                  fill="none"
                                  stroke="var(--secondary-text)"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  name="cross_circle"
                                  className={style.clearFilter}
                                />
                              </div>
                            </Box>
                          );
                        } else if (
                          key == "mIsEligibleForSameDayService_uFilter" &&
                          filtersValue[key].length > 0
                        ) {
                          return (
                            <Box
                              className={style.selectedFilterItem}
                              key={`${key}-${filtersValue[key][0]}-${filtersValue[key][0]}`}
                            >
                              Same Day Pickup
                              <div
                                onClick={() =>
                                  removeFilter(key as string, "true" as string)
                                }
                                className={style.clearFilterIcon}
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    removeFilter(
                                      key as string,
                                      "true" as string
                                    );
                                  }
                                }}
                                role="button"
                                aria-label={"clear same day pickup filter"}
                              >
                                <IconSVG
                                  width="16"
                                  height="15"
                                  viewBox="0 0 16 15"
                                  fill="none"
                                  stroke="var(--secondary-text)"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  name="cross_circle"
                                  className={style.clearFilter}
                                />
                              </div>
                            </Box>
                          );
                        } else {
                          return (
                            <>
                              {filtersValue[key].map((item) => {
                                return (
                                  <Box
                                    className={style.selectedFilterItem}
                                    key={`${key}-${item}`}
                                  >
                                    {item}
                                    <div
                                      onClick={() =>
                                        removeFilter(
                                          key as string,
                                          item as string
                                        )
                                      }
                                      tabIndex={0}
                                      onKeyDown={(e) => {
                                        if (
                                          e.key === "Enter" ||
                                          e.key === " "
                                        ) {
                                          removeFilter(
                                            key as string,
                                            item as string
                                          );
                                        }
                                      }}
                                      role="button"
                                      aria-label={`clear filter for ${item}`}
                                      className={style.clearFilterIcon}
                                    >
                                      <IconSVG
                                        width="16"
                                        height="15"
                                        viewBox="0 0 16 15"
                                        fill="none"
                                        stroke="var(--secondary-text)"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        name="cross_circle"
                                        className={style.clearFilter}
                                      />
                                    </div>
                                  </Box>
                                );
                              })}
                            </>
                          );
                        }
                      }
                    )}
                    <Box
                      className={style.clearAllFilterDesktop}
                      onClick={actionOnClearFilters}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          actionOnClearFilters();
                        }
                      }}
                      role="button"
                      aria-label={i18n.t("PRODUCTS.CLEAR_ALL")}
                    >
                      {i18n.t("PRODUCTS.CLEAR_ALL")}
                    </Box>
                  </Box>
                  <Box
                    className={style.clearAllFilterMobile}
                    onClick={actionOnClearFilters}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        actionOnClearFilters();
                      }
                    }}
                    role="button"
                    aria-label={i18n.t("PRODUCTS.CLEAR_ALL")}
                  >
                    {i18n.t("PRODUCTS.CLEAR_ALL")}
                  </Box>
                </Box>
              )}
              <Box className={style.headerActions}>
                {isSunglassesOrEyeGlasses(router) &&
                userType === USER_TYPE.ASSOCIATE &&
                !isAgent &&
                !isCDC ? (
                  <Button
                    className={style.addPOFButton}
                    onClick={() => {
                      localStorage.removeItem("viewProductData");
                      localStorage.removeItem("pofFrameData");
                      localStorage.removeItem("POFFrameVariantId");
                      if (
                        userType === USER_TYPE.ASSOCIATE &&
                        typeof window !== "undefined" &&
                        JSON.parse(
                          localStorage.getItem(
                            "CurrentSelectedPatient"
                          ) as string
                        )?.Id &&
                        localStorage.getItem("isContinueShopping") === "true"
                      ) {
                        setAddPofModalOpen(true);
                        setSelectedPatient(
                          JSON.parse(
                            localStorage.getItem(
                              "CurrentSelectedPatient"
                            ) as string
                          )
                        );
                      } else {
                        setShowPatientAssociateModal(true);
                      }
                    }}
                  >
                    {i18n.t("PRODUCTS.PATIENT_OWNED_FRAME")}
                  </Button>
                ) : null}
                {facetsList && facetsList.length > 0 && (
                  <IconButton
                    className={`${style.actionBtn} ${
                      filterOpen ? style.activeBtn : ""
                    }`}
                    onClick={() => setFilterOpen(!filterOpen)}
                  >
                    <IconSVG
                      width="14"
                      height="15"
                      viewBox="0 0 14 15"
                      fill="none"
                      fillP="#000000"
                      name="product_filter"
                    />
                    <Box>&nbsp; {i18n.t("PRODUCTS.FILTER")}</Box>
                  </IconButton>
                )}
                <IconButton
                  className={`${style.actionBtn} ${
                    anchorEl ? style.activeBtn : ""
                  }`}
                  onClick={handleClick}
                >
                  <IconSVG
                    width="14"
                    height="17"
                    viewBox="0 0 14 17"
                    fill="none"
                    fillP="#000000"
                    name="product_sort"
                  />
                  <Box>&nbsp; {i18n.t("PRODUCTS.SORT")}</Box>
                </IconButton>
                {!isMobile && open && (
                  <Sort
                    anchorEl={anchorEl}
                    open={open}
                    handleClose={handleClose}
                    handleClickSortBy={handleClickSortBy}
                    sortField={sortField}
                    isContactLense={isContactLense(router)}
                  />
                )}
                {isMobile && (
                  <Sort
                    anchorEl={anchorEl}
                    open={open}
                    handleClose={handleClose}
                    handleClickSortBy={handleClickSortBy}
                    sortField={sortField}
                    isContactLense={isContactLense(router)}
                  />
                )}
              </Box>
              <Box className={style.pageInfoSectionMobile}>
                {!loading ? (
                  <Box className={style.pageInfo}>{total} items</Box>
                ) : (
                  <Skeleton variant="text" height={25} width={65} />
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default TopHeader;
