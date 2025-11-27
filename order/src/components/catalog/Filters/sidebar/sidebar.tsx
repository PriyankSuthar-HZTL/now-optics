import React, { FC, FunctionComponent, useEffect, useState } from "react";
import styles from "./sidebar.module.scss";
import { IconButton, Button, useMediaQuery } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { FilterTitle, SideBarProps } from "@/types/catalog.type";
import { ExpandedDTO } from "@/types/ProductSearch.types";
import { getDynamicBooleanFacet } from "@/utils/common.utils";
import { generateCatalogPathName } from "@/utils/productSearch.utils";
import { useRouter } from "next/router";
import { useStore } from "@/action/action";
import AccordionComponent from "./accordion/accordion";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SideBar: FC<SideBarProps> = ({
  setFilterOpen,
  filterOpen,
  facetsList,
  filtersValue,
  setFiltersValue,
  buildUrl,
  reloadOptionForClearOption,
  setPage,
  setProductLoading,
  lastUrl,
  buildCurrentUrl,
  selectedFilters,
  setSelectedFilters,
}: SideBarProps) => {
  const isMobile = useMediaQuery("(max-width:600px)");
  const allBooleanFacets = getDynamicBooleanFacet(facetsList);
  const [toggleClear, setToggleClear] = useState(false);
  const [tempFiltersValue, setTempFiltersValue] = useState(filtersValue);
  const [tempSelectedFilters, setTempSelectedFilters] =
    useState(selectedFilters);
  const { resetProductOnPage } = useStore();
  const [expanded, setExpanded] = useState<ExpandedDTO>({
    bridge_uFilter: false,
    color_uFilter: false,
    eye_size_uFilter: false,
    frame_type_uFilter: false,
    gender_uFilter: false,
    material_uFilter: false,
    ourPrice: false,
    promotion_type_uFilter: false,
    shape_uFilter: false,
    temple_uFilter: false,
    frame_category_uFilter: false,
    cl_wear_uFilter: false,
    vColor_uFilter: false,
    mIsEligibleForSameDayService_uFilter: false,
    price: false,
  });
  const handleAccordionChange = (title: FilterTitle) => {
    setExpanded({ ...expanded, [title]: !expanded[title] });
  };
  const clearFilterClickRef = React.useRef(false);
  const router = useRouter();

  const onChangeCheckbox = (keyName: FilterTitle, value: string) => {
    clearFilterClickRef.current = false;
    const filters = JSON.parse(
      JSON.stringify(isMobile ? tempFiltersValue : filtersValue)
    );
    const updatedFilters = isMobile
      ? [...tempSelectedFilters]
      : [...selectedFilters];
    if (filters[keyName].includes(value)) {
      filters[keyName] = filters[keyName].filter(
        (item: string) => item.toString() !== value.toString()
      );

      const matchedIndex = updatedFilters.findIndex(
        (filter) => filter.keyName === keyName && filter.value === value
      );
      if (matchedIndex !== -1) {
        updatedFilters.splice(matchedIndex, 1);
      }
    } else {
      filters[keyName].push(value);
      updatedFilters.unshift({ keyName, value });
    }
    if (allBooleanFacets.includes(keyName)) {
      handleAccordionChange(keyName);
    }
    if (isMobile) {
      setTempSelectedFilters(updatedFilters);
      setTempFiltersValue(filters);
    } else {
      setSelectedFilters(updatedFilters);
      setFiltersValue(filters);
    }
  };

  useEffect(() => {
    if (isMobile) setTempFiltersValue(filtersValue);

    applyFilter();
  }, [filtersValue]);

  useEffect(() => {
    if (isMobile) {
      setTempSelectedFilters(selectedFilters);
    }
  }, [selectedFilters]);

  const handleChangePriceRange = (
    newValue: number | number[],
    keyName: string = "ourPrice"
  ) => {
    clearFilterClickRef.current = false;
    const updatedFilters = isMobile
      ? [...tempSelectedFilters]
      : [...selectedFilters];
    const matchedIndex = updatedFilters.findIndex(
      (filter) => filter.keyName === keyName
    );
    if (matchedIndex !== -1) {
      updatedFilters.splice(matchedIndex, 1);
    }
    if (newValue && Array.isArray(newValue) && newValue.length === 2) {
      updatedFilters.unshift({ keyName, value: newValue });
    }
    if (isMobile) {
      setTempFiltersValue({
        ...tempFiltersValue,
        [keyName]: newValue as number[],
      });
      setTempSelectedFilters(updatedFilters);
    } else {
      setSelectedFilters(updatedFilters);
      setFiltersValue({ ...filtersValue, [keyName]: newValue as number[] });
    }
  };

  const applyFilter = () => {
    if (lastUrl === buildCurrentUrl()) {
      return;
    }
    setProductLoading();
    resetProductOnPage();
    setPage(1);
    if (clearFilterClickRef.current == false) {
      buildUrl();
    } else {
      reloadOptionForClearOption();
      if (router?.query?.ParentOrderId) {
        const { filter, ...routerQuery } = router?.query;
        router.push({
          pathname: `${generateCatalogPathName(
            router.pathname,
            router.query.slug as string
          )}`,
          query: { ...routerQuery },
        });
      } else {
        router.push(
          `${generateCatalogPathName(
            router.pathname,
            router.query.slug as string
          )}`
        );
      }
    }
  };

  useEffect(() => {
    if (toggleClear) {
      applyFilter();
      setToggleClear(false);
    }
  }, [toggleClear]);

  const handleClose = () => {
    if (isMobile) {
      setTempFiltersValue(filtersValue);
      setTempSelectedFilters(selectedFilters);
    }

    setFilterOpen(!filterOpen);
  };

  const applyMobileFilter = () => {
    setSelectedFilters(tempSelectedFilters);
    setFiltersValue(tempFiltersValue);
    handleClose();
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h2>Filter By</h2>
        <IconButton
          className={styles.closeIcon}
          onClick={handleClose}
          role="button"
          aria-label="Filters Close Button"
        >
          <IconSVG
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </IconButton>
      </div>
      <div className={styles.accordionList}>
        {facetsList.map((facet) => (
          <AccordionComponent
            key={facet.filterField}
            expanded={expanded[facet.filterField as keyof ExpandedDTO]}
            handleChange={() =>
              handleAccordionChange(facet.filterField as FilterTitle)
            }
            elevation={0}
            data={facet}
            onChangeCheckbox={onChangeCheckbox}
            filtersValue={filtersValue}
            tempFiltersValue={tempFiltersValue}
            handleChangePriceRange={handleChangePriceRange}
          />
        ))}
      </div>
      <Button
        variant="contained"
        color="primary"
        className={styles.seeResultsButton}
        onClick={applyMobileFilter}
        tabIndex={0}
      >
        See Results
      </Button>
    </div>
  );
};

export default SideBar;
