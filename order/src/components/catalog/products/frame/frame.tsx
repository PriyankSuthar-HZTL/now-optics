import { Box, IconButton } from "@mui/material";
import React, { FunctionComponent } from "react";
import style from "./Frame.module.scss";
import Link from "next/link";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Image from "next/image";
import ProductColorProp from "@root/host/src/types/productColor.types";
import { useAppSelector } from "@/hooks/useStore";
import { useUserContext } from "@/contexts/user/user.context";
import { useFramesItemContext } from "@/contexts/Frames/frameContext";
import { useVTOContext } from "@/hooks/useVTOContext";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import { useRouter } from "next/router";
import { useFramesHead } from "@/contexts/Frames/frameHead";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { isFrameNew } from "@/utils/productSearch.utils";
import FrameLoaderImage from "@root/assets/Images/icons/frame-loader.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ProductColor = dynamic(
  () => import("host/ProductColor")
) as FunctionComponent<ProductColorProp>;

const Frame = (props: { handleRedirect?: (url: string) => void, filterOpen: boolean }) => {
  const { isUser } = useUserContext();
  const { handleTryOnClick } = useVTOContext();
  const {
    selectedVariant: variant,
    product,
    onHoveredVariantIndex,
    onColorChange,
    getUnbxdCategoryPath,
    doUseFrontImage,
  } = useFramesItemContext();

  const router = useRouter();
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const {
    addToFavorites,
    headRef,
    isProductInFavorites,
    isVisible,
    removeFromFavorites,
  } = useFramesHead();

  // ==== Render
  const [frontImg, threeQuartersImg] = variant.images;

  const ColorVariationsElement: JSX.Element = (
    <div className={style.colors}>
      {product.variants.map((item, index) => (
        <ProductColor
          {...{ index }}
          color={item.color}
          key={`${item.sku}-${item.color}-${index}`}
          changeVariant={() => onColorChange(index)}
          getActiveBorder={() => index === variant.index}
          mouseEnter={() => onHoveredVariantIndex(index)}
          mouseLeave={() => onHoveredVariantIndex(null)}
        />
      ))}
    </div>
  );
  const PricesElement: JSX.Element = (
    <>
      {(!isUser.associate || isAgent) &&
        variant.price &&
        variant.price > 0 &&
        variant.price != variant.ourPrice && (
          <span
            className={style.priceLineThrough}
            style={props.filterOpen ? { fontSize: "12px" } : {}}
          >
            ${variant.price}
          </span>
        )}

      <span
        className={style.price}
        style={props.filterOpen ? { fontSize: "14px" } : {}}
      >
        $
        {isUser.associate && !isAgent
          ? variant.price && variant.price > 0
            ? variant.price
            : "0.00"
          : variant.ourPrice && variant.ourPrice > 0
            ? variant.ourPrice
            : "0.00"}
      </span>
    </>
  );

  const pathname: string = `/product/${generateProductLink(
    variant.modelnumber,
    variant.vTitle,
    variant.sku
  )}`;

  const headClasses: string = `${style.frameHead} ${doUseFrontImage ? style["no-transition"] : ""
    } ${isVisible !== null && isVisible ? style.hovering : ""}`;

  const query = {
    pid: product.uniqueId,
    sku: variant.sku,
    filter: router?.query?.filter,
  };

  const addItemToFavorites = async () => {
    if (isProductInFavorites) {
      const token = await fetchRecaptchaToken("remove_from_favorites");
      removeFromFavorites(token);
    } else {
      const token = await fetchRecaptchaToken("add_to_favorites");
      addToFavorites(token);
    }
  };

  const productClickAnalytics = () => {
    const payload = {
      pid: `${product.uniqueId}`,
      requestId: `${localStorage.getItem("unbxd-request-id")}`,
      page: getUnbxdCategoryPath(),
      page_type: "BOOLEAN",
    };
    const Unbxd: IUnbxd | null = getUnbxd();
    if (!isUser.associate) {
      if (Unbxd && typeof Unbxd.track === "function") {
        Unbxd.track("click", payload);
      } else {
        console.error("unbxdAnalytics.js is not loaded!");
      }
    }
  };

  return (
    <Box className={style.frames} onClick={productClickAnalytics}>
      <section ref={headRef} className={headClasses}>
        <div className={style.actions}>
          {isFrameNew(variant.SellStartDate) && (
            <span className={style.new}>New!</span>
          )}
          {!isUser.associate ? (
            <IconButton
              aria-label="Favorite"
              className={`${style.favorite} ${isProductInFavorites ? style.activeFavorite : ""
                }`}
              onClick={() => addItemToFavorites()}
            >
              {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          ) : (
            <></>
          )}
        </div>

        <Link
          className={style.images}
          onClick={() => props.handleRedirect ? props.handleRedirect("*") : null}
          href={
            router?.query?.ParentOrderId
              ? {
                pathname,
                query: {
                  ...router.query,
                  ...query,
                },
              }
              : {
                pathname,
                query,
              }
          }
          as={pathname}
        >
          <Image
            alt={variant.vTitle}
            className={`img ${style["front-img"]}`}
            width={520}
            height={230}
            src={frontImg || FrameLoaderImage}
          />

          {threeQuartersImg && (
            <Image
              alt={variant.vTitle}
              className={`img ${style["three-quarters-img"]}`}
              width={520}
              height={230}
              src={threeQuartersImg || FrameLoaderImage}
            />
          )}
        </Link>
        <div className={style.row}>
          {isUser.associate && !isAgent ? (
            <p className={style.metadata}>
              <div style={{ marginBottom: "10px" }}>
                {ColorVariationsElement}
              </div>
              {variant.modelnumber} | SKU-{variant.sku}
            </p>
          ) : (
            ColorVariationsElement
          )}
          <IconButton
            className={style.tryOn}
            onClick={() => handleTryOnClick(product, variant.index)}
          >
            Try on &nbsp;&nbsp;
            <IconSVG
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              fillP="var(--secondary-text)"
              name="try_on"
            />
          </IconButton>
        </div>
      </section>
      <section className={style.frameBody}>
        <div className={`${style.row} ${style.nameRow}`}>
          <Link
            onClick={() => props.handleRedirect ? props.handleRedirect("*") : null}
            href={
              router?.query?.ParentOrderId
                ? {
                  pathname,
                  query: {
                    ...router.query,
                    ...query,
                  },
                }
                : {
                  pathname,
                  query,
                }
            }
            as={pathname}
          >
            <p
              className={`${style.name}`}
              style={props.filterOpen ? { fontSize: "14px" } : {}}
            >
              {variant.title || variant.modelnumber}
            </p>
          </Link>

          <p className={`${style.pricesGroup}`}>{PricesElement}</p>
        </div>
      </section>
    </Box>
  );
};

export default Frame;
