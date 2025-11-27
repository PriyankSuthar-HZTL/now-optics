import { Button, Grid } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import style from "./RecommendedProductsCarousel.module.scss";
import {
  RecommendedProductsDTO,
  WidgetDTO,
} from "@/types/recommendedProducts.types";
import { getRecommendedProducts } from "@/service/recommendedProducts.service";
import { ProductCarouselSkeleton } from "@root/host/src/components/skeleton_loader/carouselProductSkeleton/CarouselProductSkeleton";
import RecommendedProducts from "./recommendedProducts/RecommendedProducts";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";

const RecommendedProductCarousel = ({
  pageType,
  ids,
}: {
  pageType: string;
  ids: string[];
}) => {
  const [rawRecommendedData, setRawRecommendedData] =
    useState<WidgetDTO | null>(null);
  const [recommendedProducts, setRecommendedProducts] =
    useState<WidgetDTO | null>(null);
  const carouselRef = useRef(null as null | HTMLDivElement);
  const [leftActive, setLeftActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rightActive, setRightActive] = useState(
    pageType === "CART"
      ? recommendedProducts && recommendedProducts?.recommendations?.length > 3
      : recommendedProducts && recommendedProducts?.recommendations?.length > 4
  );

  const getUnbxdRecommendedData = async (ids: string[]) => {
    try {
      setLoading(true);
      const products = await getRecommendedProducts(pageType, ids);
      setLoading(false);
      if (products?.data?.widget1?.recommendations.length > 0) {
        setRawRecommendedData(products?.data?.widget1);
      } else if (products?.data?.widget2?.recommendations.length > 0) {
        setRawRecommendedData(products?.data?.widget2);
      } else if (products?.data?.widget3?.recommendations.length > 0) {
        setRawRecommendedData(products?.data?.widget3);
      }
    } catch (err) {
      console.log("Error while fetching Unbxd API: ", err);
    }
  };

  useEffect(() => {
    if (rawRecommendedData) {
      const modifiedRecommendations = rawRecommendedData.recommendations.filter(
        (product) => {
          if (product.productgroup === "FR") {
            return (
              product.isWebEnabled === "true" &&
              product.mIsWebEnabled === "true" &&
              product.vHasHisResImage === "true"
            );
          } else if (product.productgroup === "CL") {
            return (
              product.isWebEnabled === "true" &&
              product.mIsWebEnabled === "true"
            );
          } else {
            return product.mIsWebEnabled === "true";
          }
        }
      );

      setRecommendedProducts({
        ...rawRecommendedData,
        recommendations: modifiedRecommendations,
      });
    }
  }, [rawRecommendedData]);

  useEffect(() => {
    if (ids.length > 0) getUnbxdRecommendedData(ids);
  }, [ids]);

  const isScrolledToLeft = (el: HTMLElement) => el.scrollLeft <= 0;

  const isScrolledToRight = (el: HTMLElement) =>
    Math.abs(el.scrollLeft + el.clientWidth - el.scrollWidth) <= 1;

  const rightBtnClick = useCallback(() => {
    if (carouselRef.current) {
      const productEle = carouselRef.current.querySelector(
        `.${style.productsCard}`
      ) as HTMLElement | null;

      carouselRef.current.scrollLeft += productEle?.offsetWidth ?? 0;

      setTimeout(() => {
        setLeftActive(true);
        if (carouselRef.current && isScrolledToRight(carouselRef.current)) {
          setRightActive(false);
        }
      }, 500);
    }
  }, []);

  const leftBtnClick = useCallback(() => {
    if (carouselRef.current) {
      const productEle = carouselRef.current.querySelector(
        `.${style.productsCard}`
      ) as HTMLElement | null;

      carouselRef.current.scrollLeft -= productEle?.offsetWidth ?? 0;

      setTimeout(() => {
        setRightActive(true);
        if (carouselRef.current && isScrolledToLeft(carouselRef.current)) {
          setLeftActive(false);
        }
      }, 500);
    }
  }, []);

  const resetScroll = useCallback(() => {
    setLeftActive(false);
    recommendedProducts &&
      setRightActive(
        pageType === "CART"
          ? recommendedProducts?.recommendations.length > 3
          : recommendedProducts?.recommendations.length > 4
      );

    if (carouselRef.current) {
      carouselRef.current.style.scrollBehavior = "auto";
      carouselRef.current.scrollLeft = 0;
      carouselRef.current.style.removeProperty("scroll-behavior");
    }
  }, [recommendedProducts]);

  /**
   * Resets scroll and arrow states when product list changes.
   * On page resize, resets the scroll.
   */
  useEffect(() => {
    resetScroll();

    window.addEventListener("resize", resetScroll);

    return () => {
      window.removeEventListener("resize", resetScroll);
    };
  }, [resetScroll]);

  return (
    <div className={` ${pageType === "CART" ? style.recommendedContainerForCart : style.recommendedContainer}`}>
      <div className={`${style.productsWrapper}`}>
        {recommendedProducts &&
          recommendedProducts.recommendations.length > 0 && (
            <p className={style.widgetTitle}>
              {recommendedProducts?.widgetTitle}
            </p>
          )}
        {leftActive && (
          <ArrowBackIosIcon
            className={`${style.arrow} ${style.left}`}
            onClick={leftBtnClick}
          />
        )}
        {rightActive && (
          <ArrowForwardIosIcon
            className={`${style.arrow} ${style.right}`}
            onClick={rightBtnClick}
          />
        )}

        <Grid ref={carouselRef} container className={style.productsContainer}>
          {!recommendedProducts && loading && (
            <ProductCarouselSkeleton count={5} />
          )}
          {recommendedProducts &&
            recommendedProducts.recommendations.map(
              (product: RecommendedProductsDTO) => {
                return (
                  <Grid
                  className={`${style.productsCard} ${
                    pageType === "CART" ? style.fromCart : ""
                      }`}
                    key={product.uniqueId}
                    item
                  >
                    <RecommendedProducts
                      product={product}
                      carouselRef={carouselRef}
                    />
                  </Grid>
                );
              }
            )}
        </Grid>
      </div>
    </div>
  );
};

export default RecommendedProductCarousel;
