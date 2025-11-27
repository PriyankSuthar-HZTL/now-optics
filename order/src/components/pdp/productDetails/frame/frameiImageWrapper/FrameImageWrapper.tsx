import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  FunctionComponent,
} from "react";
import styles from "./FrameImageWrapper.module.scss";
import {
  ProductDetailImageType,
  ProductDetailVariantType,
  imageWrapperProps,
} from "@/types/ProductDetail.types";
import View360 from "@/components/pdp/productDetails/common/view360/View360";
import Image from "next/image";
import {
  imageViewType,
  productTypeCode,
} from "@/constants/productDetail.constants";
import useResponsive from "@root/host/src/hooks/useResponsive";
import { useInterval } from "@root/host/src/hooks/useInterval";
import { Box, Button, IconButton } from "@mui/material";
import { useVTOContext } from "@/hooks/useVTOContext";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Constants } from "@root/host/src/constants/Constants";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useUserContext } from "@/contexts/user/user.context";
import { useFavorites } from "@/hooks/useFavorites";
import { useFramesItemContext } from "@/contexts/Frames/frameContext";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { useAppSelector } from "@/hooks/useStore";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import ProductColorProp from "@root/host/src/types/productColor.types";
import { useRouter } from "next/router";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { VariantItem } from "@/types/catalog.type";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ProductColor = dynamic(
  () => import("host/ProductColor")
) as FunctionComponent<ProductColorProp>;

const FrameImageWrapper = ({ image360Url, productData }: imageWrapperProps) => {
  const { isUser } = useUserContext();
  const mobile_min = useMediaQuery(Constants.WINDOW_SIZE.TABLET);
  const router = useRouter();
  const { handleTryOnClick } = useVTOContext();
  const [selectedImage, setSelectedImage] = useState<{
    AlternateText: string;
    ImageType: string;
    ImageUrl: string;
  }>(
    (productData?.ContactLensDetail?.Images &&
      productData?.ContactLensDetail?.Images?.length > 0 &&
      productData?.ContactLensDetail?.Images[0]) ||
    (productData?.FrameDetail?.Images &&
      productData?.FrameDetail?.Images?.length > 0 &&
      productData?.FrameDetail?.Images[0]) ||
    (productData?.OtcDetail?.Images &&
      productData?.OtcDetail?.Images?.length > 0 &&
      productData?.OtcDetail?.Images[0]) || {
      AlternateText: "",
      ImageType: "",
      ImageUrl: "",
    }
  );
  const [showView360, setShowView360] = useState<boolean>(false);
  const [threeSixtyImages, setThreeSixtyImages] = useState<string[]>([]);
  const [scrollPosition, setScrollPosition] = useState(0);
  const imagesContainerRef: React.RefObject<HTMLDivElement> = useRef(null);
  const [selectedColor, setSelectedColor] =
    useState<ProductDetailVariantType | null>(null);
  const handleColorUpdate = (colorObject: ProductDetailVariantType) => {
    setSelectedColor(colorObject);
  };

  useEffect(() => {
    if (selectedColor) {
      router.push(
        {
          pathname: `/product/${generateProductLink(
            selectedColor?.Model as string,
            selectedColor.ProductName || "",
            selectedColor.VariantNumber || ""
          )}`,
          query: {
            pid: selectedColor.VariantNumber,
            requestId: selectedColor.Id,
            sku: selectedColor.VariantNumber,
          },
        },
        `/product/${generateProductLink(
          selectedColor?.Model as string,
          selectedColor.ProductName || "",
          selectedColor.VariantNumber || ""
        )}`
      );
    }
  }, [selectedColor]);

  const hasReached = useResponsive();

  const isFrame =
    (!productData?.ContactLensDetail || !productData?.OtcDetail) &&
    productData?.FrameDetail;

  const [isHoveringFrame, setIsHoverinFrame] = useState<boolean>(false);

  const frameImage = useMemo<{
    front: { AlternateText: string; ImageType: string; ImageUrl: string };
    back: { AlternateText: string; ImageType: string; ImageUrl: string };
  }>(() => {
    if (!isFrame) {
      return {
        front: { AlternateText: "", ImageType: "", ImageUrl: "" },
        back: { AlternateText: "", ImageType: "", ImageUrl: "" },
      };
    }

    const categoryFront = productData.FrameDetail?.Images.find(
      (img) => img.ImageType == "Category-Front"
    );
    let front = null;

    if (!categoryFront) {
      front = productData.FrameDetail?.Images.find(
        (img) => img.ImageType == "Front"
      );
    }

    const category34 = productData.FrameDetail?.Images.find(
      (img) => img.ImageType == "Category-3/4"
    );
    let img34 = null;

    if (!category34) {
      img34 = productData.FrameDetail?.Images.find(
        (img) => img.ImageType == "3/4"
      );
    }

    return {
      front: categoryFront
        ? categoryFront
        : front
          ? front
          : { AlternateText: "", ImageType: "", ImageUrl: "" },
      back: category34
        ? category34
        : img34
          ? img34
          : { AlternateText: "", ImageType: "", ImageUrl: "" },
    };
  }, [productData]);

  const frameHasOnlyFrontImage =
    isFrame &&
    frameImage.front?.ImageUrl !== "" &&
    frameImage.back?.ImageUrl === "";

  const frameHasOnlyFrontBackImage =
    isFrame &&
    frameImage.front?.ImageUrl === "" &&
    frameImage.back?.ImageUrl !== "";

  const frameHasBothImages =
    isFrame &&
    frameImage.front?.ImageUrl !== "" &&
    frameImage.back?.ImageUrl !== "";

  useInterval(
    () => setIsHoverinFrame((prevState) => !prevState),
    !hasReached.lg && frameHasBothImages ? 3000 : null
  );

  useEffect(() => {
    if (productData) {
      setSelectedImage(
        getProductImages()
          ? getProductImages()[0]
          : { AlternateText: "", ImageType: "", ImageUrl: "" }
      );

      let tempViewImages =
        productData?.FrameDetail?.Images &&
          productData?.FrameDetail?.Images?.length > 0
          ? productData?.FrameDetail?.Images?.filter((imageObject) =>
            imageObject.ImageType?.startsWith("360-")
          ).map((imageObject) => imageObject?.ImageUrl)
          : [];

      setThreeSixtyImages([...(tempViewImages as string[])]);
    }
  }, [productData]);

  useEffect(() => {
    if (imagesContainerRef.current) {
      imagesContainerRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);

  const handleArrowIconClick = () => {
    const scrollAmount = 100;
    if (imagesContainerRef && imagesContainerRef.current) {
      const newScrollPosition = scrollPosition + scrollAmount;
      if (
        newScrollPosition + imagesContainerRef.current.offsetWidth <=
        imagesContainerRef.current.scrollWidth
      ) {
        setScrollPosition(newScrollPosition);
      }
    }
  };

  /**
   *  filter front view images
   * @param images
   * @returns
   */
  const frontViewImages = (images: ProductDetailImageType[]) => {
    return images.filter(
      (image) => image.ImageType.toLowerCase() === imageViewType.FRONT
    );
  };

  /**
   *  filter left side view images
   * @param images
   * @returns
   */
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
   *  frame, OTC, contacts
   * @returns
   */
  const getProductImages = () => {
    let sliderImages: ProductDetailImageType[] | undefined = [];
    if (productData?.ContactLensDetail?.Images) {
      sliderImages = productData?.ContactLensDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      );
    } else if (productData?.FrameDetail?.Images) {
      sliderImages = productData?.FrameDetail?.Images?.filter(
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

  /**
   *  Get slider image count
   * @returns
   */
  const getProductImageCount = () => {
    let imagesLength: number | undefined = 0;
    if (productData?.ContactLensDetail?.Images) {
      imagesLength = productData?.ContactLensDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      ).length;
    } else if (productData?.FrameDetail?.Images) {
      imagesLength = productData?.FrameDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      ).length;
    } else if (productData?.OtcDetail?.Images) {
      imagesLength = productData?.OtcDetail?.Images?.filter(
        (image) => !image.ImageType?.startsWith("360-")
      ).length;
    }

    return imagesLength || 0;
  };

  const getModifiedProductDataForVTO = (product: any) => {
    const modifiedproduct = {
      uniqueId: product.FrameDetail.ProductName,
      variants: product.FrameDetail.Variants.map((variant: any) => {
        return {
          bridge: product.FrameDetail.BridgeWidth,
          eye_size: product.FrameDetail.EyeSize,
          gender: [`${product.FrameDetail.Gender}`],
          id: variant.Id,
          material: product.FrameDetail.Material,
          modelnumber: product.FrameDetail.Model,
          ourPrice: product.FrameDetail.Price,
          price: product.FrameDetail.ListPrice,
          shape: product.FrameDetail.Shape,
          sku: variant.VariantNumber,
          vTitle: product.FrameDetail.VTitle,
          variantId: variant.Id,
          variantNumber: product.FrameDetail.VariantNumber,
          title: product.FrameDetail.VTitle,
          SellStartDate: "",
          color: variant.ColorDescription,
          images: product.FrameDetail.Images,
        };
      }),
    };
    return modifiedproduct;
  };

  const getProductName = () => {
    if (productData?.ProductType === productTypeCode?.CONTACT) {
      return productData?.ContactLensDetail?.ProductName;
    } else if (productData?.ProductType === productTypeCode?.OC) {
      return productData?.OtcDetail?.ProductName;
    } else if (productData?.ProductType === productTypeCode?.FRAME) {
      return productData?.FrameDetail?.ProductName;
    }
  };

  const productName = getProductName() as string;

  const variant = {
    ...getModifiedProductDataForVTO(productData).variants[0],
    variantNumber: productData?.FrameDetail?.VariantNumber?.toString(),
    brand: [productData?.FrameDetail?.Brand],
    images: [frameImage.front?.ImageUrl, frameImage.back?.ImageUrl],
    title: productData?.FrameDetail?.ProductName,
    sku: productData?.FrameDetail?.VariantNumber,
    modelnumber: productData?.FrameDetail?.Model
  } as unknown as VariantItem;

  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { isProductInFavorites, addToFavorites, removeFromFavorites } =
    useFavorites(variant);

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
    <div className={styles.imageWrapper}>
      <View360
        numImages={15}
        isOpen={showView360}
        toggle={() => setShowView360(false)}
        imageUrl={image360Url || ""}
        sku={""}
        threeSixtyImages={threeSixtyImages}
      />
      <div className={styles.favoriteIconWrapper}>
        {!isUser.associate ? (
          <IconButton
            aria-label="Favorite"
            className={`${styles.favorite} ${isProductInFavorites ? styles.activeFavorite : ""
              }`}
            onClick={() => addItemToFavorites()}
          >
            {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        ) : (
          <></>
        )}
      </div>
      <div className={styles.imageContainer}>
        {(frameHasOnlyFrontImage || frameHasOnlyFrontBackImage) && (
          <Image
            src={
              frameHasOnlyFrontImage
                ? frameImage.front?.ImageUrl
                : frameImage.back?.ImageUrl
            }
            alt={
              (frameHasOnlyFrontImage
                ? frameImage.front?.AlternateText
                : frameImage.back?.AlternateText) || productName
            }
            className={styles.image}
            width={902}
            height={360}
            style={{ height: "100%", width: "100%" }}
            priority
            fetchPriority="high"
          />
        )}

        {frameHasBothImages && (
          <div
            className={styles.imageHoverWrapper}
            style={{ height: "100%", width: "100%" }}
            onMouseEnter={() => {
              setIsHoverinFrame(true);
            }}
            onMouseLeave={() => {
              setIsHoverinFrame(false);
            }}
          >
            {isHoveringFrame ? (
              <Image
                src={frameImage.back?.ImageUrl}
                alt={frameImage.back?.AlternateText || productName}
                className={styles.image}
                width={902}
                height={360}
                style={{ height: "100%", width: "100%" }}
              />
            ) : (
              <Image
                src={frameImage.front?.ImageUrl}
                alt={frameImage.front?.AlternateText || productName}
                className={styles.image}
                width={902}
                height={360}
                style={{
                  height: "100%",
                  width: "100%",
                  opacity: isHoveringFrame ? 0 : 1,
                }}
              />
            )}
          </div>
        )}
      </div>
      <div className={styles.toolSection}>
        <Box className={styles.colorDivWrapper} data-testid="color-item">
          {productData?.FrameDetail?.Variants?.map(
            (variant: ProductDetailVariantType, index: number) => (
              <ProductColor
                key={variant.ColorId}
                color={variant?.ColorDescription || "white"}
                index={index}
                getActiveBorder={() => {
                  return (
                    selectedColor?.ColorDescription ===
                    variant.ColorDescription ||
                    productData?.FrameDetail?.VariantNumber ===
                    variant.VariantNumber
                  );
                }}
                changeVariant={() => {
                  handleColorUpdate(variant);
                }}
              />
            )
          )}
        </Box>
        <IconButton
          className={styles.tryOn}
          onClick={() =>
            handleTryOnClick(getModifiedProductDataForVTO(productData), 0)
          }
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
    </div>
  );
};

export default FrameImageWrapper;
