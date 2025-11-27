import React, { FunctionComponent, useCallback } from "react";
import { useRouter } from "next/router";
import style from "./productList.module.scss";
import { Box, Button } from "@mui/material";
import { useStore } from "../../../action/action";
import { ProductDTO } from "@/types/ProductSearch.types";
import { generateCatalogPathName } from "@/utils/productSearch.utils";
import { FramesItemProvider } from "@/contexts/Frames/frameContext";
import { useFrameHoverOnResize } from "@/hooks/useFrameHoverOnResize";
import Frame from "./frame/frame";
import Contact from "./contact/contact";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import ProductsSkeleton from "@/components/skeleton_loader/products/ProductsSkeleton";
import { ProductItem } from "@/types/catalog.type";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ProductList = (props: {
  handleIncreasePageCount: () => void;
  loading?: boolean;
  total?: number;
  filterOpen: boolean;
}) => {
  const { handleIncreasePageCount, loading, filterOpen } = props;
  const router = useRouter();
  const pathname = generateCatalogPathName(
    router.pathname,
    router.query.slug as string
  );
  const isContactLens = pathname.includes("contacts");
  const isOtc =
    pathname.includes("all-eye-health-products") ||
    pathname.includes("vision-supplements") ||
    pathname.includes("eye-care-products") ||
    pathname.includes("computer-blue-light-filtering-glasses");

  const { products } = useStore();

  const getGlassesProducts = () =>
    products.filter((product: ProductDTO) => product.variants.length > 0);

  const shouldRenderGlassesElements: boolean =
    products && !isContactLens && !isOtc;

  const doUseHoverBasedOnResize: boolean = useFrameHoverOnResize();

  const getProducts = useCallback(() => {
    const list: ProductItem[] = [];

    for (let i = 0; i < getGlassesProducts().length; i++) {
      const item = getGlassesProducts()[i];

      if (!item.variants || item.variants.length === 0) {
        continue;
      }

      const filteredVariants = item.variants.filter((variant) => {
        return !(!variant.vColor || variant.vColor.length === 0);
      });

      if (filteredVariants.length === 0) {
        continue;
      }

      const product: ProductItem = {
        uniqueId: item.uniqueId,
        variants: filteredVariants
          .map((variant) => ({
            SellStartDate: (variant as any).SellStartDate,
            brand: variant.brand,
            bridge: variant.bridge,
            color: variant.vColor[0],
            eye_size: variant.eye_size,
            gender: variant.gender,
            id: variant.id,
            images: variant.images ? JSON.parse(variant.images) : [],
            material: variant.material,
            modelnumber: variant.modelnumber,
            ourPrice: variant.ourPrice,
            price: variant.price,
            shape: variant.shape,
            sku: variant.sku,
            title: variant.title,
            vTitle: variant.vTitle,
            variantId: variant.variantId,
            variantNumber: variant.variantNumber,
            vDisplaySequence: variant.vDisplaySequence,
            categoryPath: variant.categoryPath,
          }))
          .sort((first, second) => {
            return first.vDisplaySequence - second.vDisplaySequence;
          }),
      };
      list.push(product);
    }
    return list;
  }, [getGlassesProducts()]);

  const showLoadMoreButton = () => {
    return (
      products &&
      products.length > 0 &&
      props.total &&
      props.total > products.length
    );
  };

  return (
    <>
      <Box className={style.list}>
        {shouldRenderGlassesElements &&
          getProducts().map((product: any) => {
            return (
              <FramesItemProvider
                key={product.uniqueId}
                {...{ doUseHoverBasedOnResize, product }}
              >
                <Frame filterOpen={filterOpen}></Frame>
              </FramesItemProvider>
            );
          })}
        {products &&
          (isContactLens || isOtc) &&
          (products as any).map((product: ProductItem) => {
            return (
              <FramesItemProvider
                key={product.uniqueId}
                {...{ doUseHoverBasedOnResize: false, product }}
              >
                <Contact data={product} {...{ isContactLens, isOtc }} />
              </FramesItemProvider>
            );
          })}
      </Box>
      {loading && (
        <ProductsSkeleton
          length={3}
          variant={isContactLens || isOtc ? "cl" : "sg"}
        />
      )}
      {showLoadMoreButton() && (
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
        </Box>
      )}
    </>
  );
};

export default ProductList;
