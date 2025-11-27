import React, { FunctionComponent } from "react";
import style from "./accordion.module.scss";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  accordionSummaryClasses,
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Tooltip,
  Typography,
} from "@mui/material";
import { RangeDTO } from "@/types/ProductSearch.types";
import {
  generateCatalogPathName,
  isCheckedOption,
} from "@/utils/productSearch.utils";
import { useRouter } from "next/router";
import {
  allCode,
  frameCategoryConstants,
  genderFilterConstants,
  hideFilterConstants,
} from "@/constants/pageFilter.constants";
import { onlyContactLens } from "@/constants/catalog.constants";
import { isAssociate, isBooleanFacet } from "@/utils/common.utils";
import { AccordionProps, FilterTitle } from "@/types/catalog.type";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { ProductColorCode } from "@root/host/src/constants/product-colors.constants";
import { ProductShapImage } from "@root/host/src/constants/product-shape.constant";
import Image from "next/image";
import loaderImage from "@root/assets/Images/icons/frame-loader.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AccordionComponent = (props: AccordionProps) => {
  const {
    expanded,
    handleChange,
    elevation,
    data,
    onChangeCheckbox,
    filtersValue,
    tempFiltersValue,
    handleChangePriceRange,
  } = props;

  const router = useRouter();
  const pathname = generateCatalogPathName(
    router.pathname,
    router.query.slug as string
  );
  const isBooleanFacetValue = isBooleanFacet(data);

  const handlePriceFilterClick = (value: number[]) => {
    const selectedValue =
      tempFiltersValue && tempFiltersValue[data.filterField]
        ? tempFiltersValue[data.filterField]
        : filtersValue[data.filterField];
    if (JSON.stringify(selectedValue) === JSON.stringify(value)) {
      handleChangePriceRange([], data.filterField);
    } else {
      handleChangePriceRange(value, data.filterField);
    }
  };

  const getPriceFilters = (start: number, end: number, keyName: string) => {
    const filters = [
      { label: "Under $50", value: [start, 50] },
      { label: "Under $100", value: [50, 100] },
      { label: "$100 - $199", value: [100, 200] }
    ];

    if (keyName != "ourPrice") {
      filters.push({ label: "$200+", value: [200, end] });
    }

    return filters.map((filter) => (
      <Box
        key={filter.label}
        className={`filter-radio ${
          (tempFiltersValue && tempFiltersValue[data.filterField]
            ? tempFiltersValue[data.filterField]
            : filtersValue[data.filterField])[0] == filter.value[0]
            ? "active"
            : ""
        }`}
        onClick={() => handlePriceFilterClick(filter.value)}
        sx={{
          marginLeft: 0,
          marginRight: 0,
        }}
        role="button"
        tabIndex={0}
        onKeyUp={(ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            handlePriceFilterClick(filter.value);
          }
        }}
        aria-label={`Price Filter: ${filter.label}`}
      >
        {filter.label}
      </Box>
    ));
  };

  const accordionDetailPage = (
    type: string,
    values: (string | number)[] | RangeDTO,
    keyName: string
  ) => {
    const restrictLabelsByPathname = genderFilterConstants[pathname];

    switch (type) {
      case "facet_fields": {
        if (Array.isArray(values)) {
          let onlyFacetFields = (values as (string | number)[]).filter(
            (value) => typeof value === "string" && value.length > 0
          );
          if (data.displayName === "Material") {
            let index = onlyFacetFields.indexOf("PM");
            if (index !== -1) {
              onlyFacetFields.splice(index, 1, "Plastic/Metal");
            }
          }
          if (
            onlyContactLens[pathname as keyof typeof onlyContactLens] === ""
          ) {
            //Note: if pathname is not contact lens then only check below conditions
            if (keyName === "gender_uFilter") {
              onlyFacetFields = onlyFacetFields.filter((value) =>
                restrictLabelsByPathname.includes(value.toString())
              );
            }
            if (keyName === "frame_category_uFilter") {
              onlyFacetFields = onlyFacetFields.filter((value) => {
                const restrictLabelsByCategory =
                  frameCategoryConstants[pathname];

                if (restrictLabelsByCategory === allCode) return true;
                return restrictLabelsByCategory === value.toString();
              });
            }
          }

          //Add sunglasses to the end of the list when type Frame Type
          let showSunglasses = false;
          let pattern = /Eyeglasses/i;

          if (keyName === "frame_type_uFilter") {
            for (let i = 0; i < onlyFacetFields.length; i++) {
              if (pattern.test(onlyFacetFields[i].toString())) {
                showSunglasses = true;
                break;
              }
            }
          }
          const getColorCode = (color: string) => {
            const productColorCodes = ProductColorCode as any;
            return productColorCodes[color] as string[];
          };

          const getShapImage = (shape: string) => {
            const productShapeImage = ProductShapImage as any;
            return productShapeImage[shape] as string;
          };

          return (
            <FormGroup className={style.accordionFormGroup}>
              {onlyFacetFields.sort().map((option) => {
                return (
                  <div key={option}>
                    <FormControlLabel
                      sx={{
                        marginLeft: 0,
                        marginRight: 0,
                      }}
                      control={
                        <Checkbox
                          sx={{
                            "&.Mui-checked": {
                              color: "#A9AFBB",
                            },
                            "&.MuiCheckbox-root": {
                              display: "none",
                            },
                          }}
                          onChange={() =>
                            onChangeCheckbox(
                              data.filterField as FilterTitle,
                              option.toString()
                            )
                          }
                          checked={isCheckedOption(
                            tempFiltersValue &&
                              tempFiltersValue[data.filterField]
                              ? tempFiltersValue[data.filterField]
                              : filtersValue[data.filterField],
                            option.toString()
                          )}
                        />
                      }
                      label={
                        <Tooltip
                          title={(option as string).length > 12 ? option : ""}
                          placement="top"
                          arrow
                          tabIndex={0}
                          role="button"
                          aria-label={option + ""}
                          onKeyUp={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              onChangeCheckbox(
                                data.filterField as FilterTitle,
                                option.toString()
                              );
                            }
                          }}
                        >
                          <div
                            className={`${
                              keyName == "shape_uFilter"
                                ? style.shapeLabel
                                : style.filterLabel
                            } ${
                              keyName == "vColor_uFilter" ||
                              keyName == "vColorGroup_uFilter"
                                ? style.jcl
                                : ""
                            } ${
                              isCheckedOption(
                                tempFiltersValue &&
                                  tempFiltersValue[data.filterField]
                                  ? tempFiltersValue[data.filterField]
                                  : filtersValue[data.filterField],
                                option.toString()
                              )
                                ? style.labelChecked
                                : ""
                            }
                          ${
                            keyName != "shape_uFilter" &&
                            keyName != "vColor_uFilter" &&
                            keyName != "vColorGroup_uFilter" &&
                            style.limitedLetter
                          }`}
                          >
                            {(keyName == "vColor_uFilter" ||
                              keyName == "vColorGroup_uFilter") &&
                            getColorCode(option as string) &&
                            getColorCode(option as string).length ? (
                              getColorCode(option as string).length > 1 ? (
                                <Box className={style.colorDiv}>
                                  <Box
                                    className={style.subColorDiv}
                                    sx={{
                                      background: `linear-gradient(90deg,${
                                        getColorCode(option as string)[0]
                                      } 0%, ${
                                        getColorCode(option as string)[1]
                                      } 100%)`,
                                    }}
                                  />
                                </Box>
                              ) : (
                                <Box className={style.colorDiv}>
                                  <Box
                                    className={`${style.subColorDiv} ${
                                      (option === "White" ||
                                        option === "Clear") &&
                                      style.whiteColorDiv
                                    }`}
                                    sx={{
                                      background: getColorCode(
                                        option as string
                                      )[0],
                                    }}
                                  />
                                </Box>
                              )
                            ) : null}
                            {keyName == "shape_uFilter" && (
                              <Box className={style.shapeImageDiv}>
                                <Image
                                  width={119}
                                  height={88}
                                  alt={option as string}
                                  src={
                                    getShapImage(option as string) ||
                                    loaderImage
                                  }
                                  className={
                                    getShapImage(option as string)
                                      ? ""
                                      : style.shapeImage
                                  }
                                ></Image>
                              </Box>
                            )}
                            {option}
                            {(keyName == "vColor_uFilter" ||
                              keyName == "vColorGroup_uFilter") && <div></div>}
                          </div>
                        </Tooltip>
                      }
                    />
                  </div>
                );
              })}
              {showSunglasses && (
                <div>
                  <Typography
                    onClick={() => router.push("/catalog/sunglasses")}
                    role="button"
                    tabIndex={0}
                    onKeyUp={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        router.push("/catalog/sunglasses");
                      }
                    }}
                    aria-label="Sunglasses Filter"
                    className={style.sunglassLabel}
                  >
                    Sunglasses
                  </Typography>
                </div>
              )}
            </FormGroup>
          );
        }
      }
      case "facet_ranges": {
        if (!Array.isArray(values)) {
          const { start, end } = values;
          return (
            <Box className={style.radioGroupStyle}>
              {getPriceFilters(start, end, keyName) || null}
            </Box>
          );
        }
      }
      default:
        return null;
    }
  };

  const hideFilters =
    hideFilterConstants[pathname as keyof typeof hideFilterConstants];

  if (hideFilters && hideFilters.includes(data.filterField)) {
    return null;
  }

  if (
    onlyContactLens[pathname as keyof typeof onlyContactLens]?.length > 0 &&
    data.filterField !== "cl_wear_uFilter" &&
    data.filterField !== "brand_uFilter" &&
    data.filterField !== "title_uFilter" &&
    data.filterField !== "categoryPath2_uFilter"
  ) {
    return null;
  }

  if (Array.isArray(data.values) && data.values.length === 0) {
    return null;
  }

  if (data.filterField === "price" && !isAssociate()) {
    return null;
  }

  if (data.filterField === "ourPrice" && isAssociate()) {
    return null;
  }

  return (
    <div>
      {!isBooleanFacetValue && (
        <Accordion
          expanded={expanded}
          onChange={() => {
            handleChange();
          }}
          elevation={elevation}
          className={!expanded ? style.accordionBottomBorder : ""}
        >
          <AccordionSummary
            expandIcon={
              <IconSVG
                width="14"
                height="14"
                viewBox="0 -1 10 20"
                fill="none"
                fillP="#4D4D4D"
                name={"arrow_thin_right"}
              />
            }
            sx={{
              [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
                {
                  transform: "rotate(90deg)",
                },
            }}
            className={style.accordionSummary}
            classes={{ content: style.accordionContent }}
            aria-controls="panel1-content"
            id="panel1-header"
            aria-label={data.displayName}
          >
            <Box className={style.accordionTitle}>{data.displayName}</Box>
          </AccordionSummary>

          <AccordionDetails className={style.accordionDetails}>
            <FormGroup>
              <AccordionDetails className={style.accordionDetails}>
                {accordionDetailPage(data.type, data.values, data.filterField)}
              </AccordionDetails>
            </FormGroup>
          </AccordionDetails>
        </Accordion>
      )}
      {isBooleanFacetValue && (
        <Box className={style.booleanFacet}>
          <Box className={style.booleanFacetTitle}>{data.displayName}</Box>
          <FormControlLabel
            className={style.onlyCheckBoxStyle}
            control={
              <Checkbox
                aria-label={`Checkbox Filter: ${data.displayName}`}
                onKeyUp={(ev) => {
                  if (ev.key === "Enter") {
                    onChangeCheckbox(data.filterField as FilterTitle, "true");
                  }
                }}
                sx={{
                  "&.Mui-checked": {
                    color: "#A9AFBB",
                  },
                  "&.MuiCheckbox-root": {
                    padding: "5px 0",
                  },
                }}
                onChange={() =>
                  onChangeCheckbox(data.filterField as FilterTitle, "true")
                }
                checked={isCheckedOption(
                  tempFiltersValue && tempFiltersValue[data.filterField]
                    ? tempFiltersValue[data.filterField]
                    : filtersValue[data.filterField],
                  "true"
                )}
                size="small"
              />
            }
            label={""}
          />
        </Box>
      )}
    </div>
  );
};

export default AccordionComponent;
