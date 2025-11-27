import { Box, IconButton } from "@mui/material";
import style from "./RecommendedProducts.module.scss";

import Image from "next/image";
import { RecommendedProductsDTO } from "@/types/recommendedProducts.types";
import { FunctionComponent, MutableRefObject, useState } from "react";
import FrameLoaderImage from "@root/assets/Images/icons/frame-loader.svg";
import {
  generateProductLink,
  isDefaultImage,
} from "@root/host/src/utils/common.utils";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Link from "next/link";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { useFavorites } from "@/hooks/useFavorites";
import { useUserContext } from "@/contexts/user/user.context";
import { VariantItem } from "@/types/catalog.type";
import { useAppSelector } from "@/hooks/useStore";
import ClLoader from "@root/assets/Images/icons/cl-loader.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface FrameProps {
  product: RecommendedProductsDTO;
  carouselRef: MutableRefObject<HTMLDivElement | null>;
}

const RecommendedProducts = (props: FrameProps) => {
  const { product, carouselRef } = props;
  const productImage = product.productImageUrl
    ? product.productImageUrl
    : FrameLoaderImage;

  const variant = {
    variantNumber: product?.sku?.toString(),
    brand: [product?.brand],
    images: [product?.productImageUrl],
    modelnumber: product?.modelnumber,
    title: product?.title
  } as unknown as VariantItem;

  const { isUser } = useUserContext();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { isProductInFavorites, addToFavorites, removeFromFavorites } =
    useFavorites(variant);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);

  const addItemToFavorites = async () => {
    if (isProductInFavorites) {
      const token = await fetchRecaptchaToken("remove_from_favorites");
      removeFromFavorites(token);
    } else {
      const token = await fetchRecaptchaToken("add_to_favorites");
      addToFavorites(token);
    }
  };
  return (
    <Box key={product.uniqueId}>
      <Box className={style.product}>
        <Box
          className={`${style.imageWrapper}`}
        >
          <div
            id={`product${product.uniqueId}`}
            className={style.productImageStyle}
          >
            {/* <div className={style.favoriteIconWrapper}>
              {!isUser.associate ? (
                <IconButton
                  aria-label="Favorite"
                  className={`${style.favorite} ${isProductInFavorites ? style.activeFavorite : ""
                    }`}
                  onClick={() => addItemToFavorites()}
                >
                  {isProductInFavorites ? (
                    <FavoriteIcon />
                  ) : (
                    <FavoriteBorderIcon />
                  )}
                </IconButton>
              ) : (
                <></>
              )}
            </div> */}
            <Link
              href={{
                pathname: `/product/${generateProductLink(
                  product.modelnumber,
                  product.title,
                  product.sku,
                  product.productgroup
                )}`,
                query: {
                  pid: product.uniqueId,
                  sku: product.sku,
                },
              }}
              as={`/product/${generateProductLink(
                product.modelnumber,
                product.title,
                product.sku,
                product.productgroup
              )}`}
            >
              <Image
                alt={product.title}
                className={style.productImage}
                width={404}
                height={200}
                layout="responsive"
                src={product.productImageUrl ? product.productImageUrl : product.productgroup !== "FR" ? ClLoader : FrameLoaderImage}
              />
            </Link>
          </div>
          <Box className={style.body__row}>
            <div>
              <p className={style.body__name}>{product.title}</p>
            </div>
            {product.productgroup === "FR" && (
              <p
                className={`${style["body__prices-group"]} ${style["body__prices-group--desktop"]}`}
              >
                {(!isUser.associate || isAgent) &&
                  product.price &&
                  product.price > 0 &&
                  product.price != product.ourPrice && (
                    <span className={style["body__price-line-through"]}>
                      ${product.price}
                    </span>
                  )}
                <span className={style["body__price"]}>
                  $
                  {isUser.associate && !isAgent
                    ? product.price && product.price > 0
                      ? product.price
                      : "0.00"
                    : product.ourPrice && product.ourPrice > 0
                      ? product.ourPrice
                      : "0.00"}
                </span>
              </p>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default RecommendedProducts;
