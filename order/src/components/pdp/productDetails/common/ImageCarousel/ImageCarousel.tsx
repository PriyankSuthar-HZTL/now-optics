import React from "react";
import styles from "./ImageCarousel.module.scss";
import { ProductDetailImageType } from "@/types/ProductDetail.types";
import Image from "next/image";
import {
  imageViewType,
  productTypeCode,
} from "@/constants/productDetail.constants";
import { IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useUserContext } from "@/contexts/user/user.context";
import { useFavorites } from "@/hooks/useFavorites";
import { useFramesItemContext } from "@/contexts/Frames/frameContext";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ProductDetailType } from "@/types/ProductDetail.types";
import { useRouter } from "next/router";
import { generateCatalogPathName } from "@/utils/productSearch.utils";
import { VariantItem } from "@/types/catalog.type";

const ImageCarousel = (props: { productData: ProductDetailType }) => {
  const { isUser } = useUserContext();
  const { productData } = props;
  const router = useRouter();
  const pathname = generateCatalogPathName(
    router.pathname,
    router.query.slug as string
  );

  const frontViewImages = (images: ProductDetailImageType[]) => {
    return images.filter(
      (image) => image.ImageType.toLowerCase() === imageViewType.FRONT
    );
  };

  const leftViewImages = (images: ProductDetailImageType[]) => {
    return images.filter(
      (image) => image.ImageType.toLowerCase() === imageViewType.LEFT
    );
  };

  /**
   *  filter right view images
   * @param images
   * @returns
   */
  const rightViewImages = (images: ProductDetailImageType[]) => {
    return images.filter(
      (image) => image.ImageType.toLowerCase() === imageViewType.RIGHT
    );
  };

  /**
   *  filter back view images
   * @param images
   * @returns
   */
  const backViewImages = (images: ProductDetailImageType[]) => {
    return images.filter(
      (image) => image.ImageType.toLowerCase() === imageViewType.BACK
    );
  };

  /**
   *  filter extra images other than
   * front, left, right, back
   * @param images
   * @returns
   */
  const otherViewImages = (images: ProductDetailImageType[]) => {
    return images.filter((image) => {
      return (
        image.ImageType.toLowerCase() !== imageViewType.FRONT &&
        image.ImageType.toLowerCase() !== imageViewType.LEFT &&
        image.ImageType.toLowerCase() !== imageViewType.RIGHT &&
        image.ImageType.toLowerCase() !== imageViewType.BACK
      );
    });
  };

  /**
   *  Get product details slider images for
   *  OTC, contacts
   * @returns
   */
  const getProductImages = () => {
    let sliderImages: ProductDetailImageType[] | undefined = [];
    if (productData?.ContactLensDetail?.Images) {
      sliderImages = productData?.ContactLensDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      );
    } else if (productData?.OtcDetail?.Images) {
      sliderImages = productData?.OtcDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      );
    }
    return [
      ...frontViewImages(sliderImages || []),
      ...rightViewImages(sliderImages || []),
      ...leftViewImages(sliderImages || []),
      ...backViewImages(sliderImages || []),
      ...otherViewImages(sliderImages || []),
    ];
  };

  const getProductName = () => {
    if (productData?.ProductType === productTypeCode?.CONTACT) {
      return productData?.ContactLensDetail?.ProductName;
    } else if (productData?.ProductType === productTypeCode?.OC) {
      return productData?.OtcDetail?.ProductName;
    }
  };

  const productName = getProductName() as string;
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const variant = {
    id:
      productData?.OtcDetail?.MasterProductId?.toString() ||
      productData?.ContactLensDetail?.MasterProductId?.toString(),
    variantNumber: productData?.OtcDetail?.MasterProductId?.toString() || productData?.ContactLensDetail?.MasterProductId?.toString(),
    brand: [productData?.OtcDetail?.Brand || productData?.ContactLensDetail?.Brand],
    images: [productData?.OtcDetail?.Images?.[0]?.ImageUrl|| productData?.ContactLensDetail?.Images?.[0]?.ImageUrl ],
    title: productData?.OtcDetail?.ProductName || productData?.ContactLensDetail?.SubBrand,
    sku: productData?.ContactLensDetail?.Model || null,
    modelnumber: productData?.OtcDetail?.Model || productData?.ContactLensDetail?.SubBrand,
    productGroup : productData.ProductType
  } as unknown as VariantItem;

  const { isProductInFavorites, addToFavorites, removeFromFavorites } =
    useFavorites(variant, true, true);

  const addItemToFavorites = async () => {
    if (isProductInFavorites) {
      const token = await fetchRecaptchaToken("remove_from_favorites");
      removeFromFavorites(token);
    } else {
      const token = await fetchRecaptchaToken("add_to_favorites");
      addToFavorites(token);
    }
  };
  const settings = {
    dots: true,
    infinite: false,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
  };

  return (
    <div className={styles.imageWrapper}>
      <div className={styles.favoriteIconWrapper}>
        {!isUser.associate ? (
          <IconButton
            aria-label="Favorite"
            className={`${styles.favorite} ${
              isProductInFavorites ? styles.activeFavorite : ""
            }`}
            onClick={() => addItemToFavorites()}
          >
            {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        ) : null}
      </div>
      <div className={`${styles.imageContainer} pdpImageWrapper`}>
        <Slider {...settings}>
          {getProductImages().map((image) => (
            <div>
              <Image
                key={`image_${image.ImageUrl}`}
                src={image?.ImageUrl}
                alt={image?.AlternateText || productName}
                className={styles.image}
                width={902}
                height={250}
                style={{ width: "100%" }}
                priority
                fetchPriority="high"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ImageCarousel;
