import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  ToggleButtonGroup,
  ToggleButton,
  styled,
  toggleButtonGroupClasses,
  Grid,
  Button,
} from "@mui/material";
import style from "./productSection.module.scss";
import { ProductDTO } from "@/types/order-common.types";
import { getVariantColor } from "@/utils/common.utils";
import Frames from "./frames/frames";
import Contacts from "./contacts/contacts";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { ProductCarouselSkeleton } from "@/components/skeleton_loader/carouselProductSkeleton/CarouselProductSkeleton";
import { getProducts } from "@/service/common.service";

/**
 * Checks if a container is scrolled to the leftmost position.
 */
const isScrolledToLeft = (el: HTMLElement) => el.scrollLeft <= 0;

/**
 * Checks if a container is scrolled to the rightmost position.
 */
const isScrolledToRight = (el: HTMLElement) =>
  Math.abs(el.scrollLeft + el.clientWidth - el.scrollWidth) <= 1;

// Styled component for toggle buttons used to switch between product types
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  [`&`]: {
    backgroundColor: "#f4f4f4",
    borderRadius: "2rem",
  },
  [`& .${toggleButtonGroupClasses.grouped}`]: {
    margin: theme.spacing(0.5),
    border: 0,
    borderRadius: "2rem",
    textTransform: "none",
    fontWeight: "normal",
    padding: "5px 11px",
    [`&.${toggleButtonGroupClasses.selected}`]: {
      backgroundColor: "#ffffff",
      boxShadow: "0px 1px 5px 0px rgba(0, 0, 0, 0.2)",
    },
  },
  [`& .${toggleButtonGroupClasses.middleButton},& .${toggleButtonGroupClasses.lastButton}`]:
  {
    marginLeft: -1,
    borderLeft: "1px solid transparent",
  },
}));

/**
 * Renders a horizontally scrollable product carousel.
 * Used in both the home page and `/reorder-save-contact-lenses/`.
 */
export function ProductCarousel({
  alignment,
  products,
  productClassName = "",
  isOtc = false,
  applyImgBGColor,
}: {
  alignment: "Eyeglasses" | "Sunglasses" | "Contacts";
  products: ProductDTO[];
  productClassName?: string;
  isOtc?: boolean;
  applyImgBGColor?: boolean;
}) {
  const carouselRef = useRef(null as null | HTMLDivElement);
  const [leftActive, setLeftActive] = useState(false);
  const [rightActive, setRightActive] = useState(products.length > 4);

  /**
   * Maps eyeglass/sunglass product data into frame component format.
   */
  const mapFrameData = useCallback((product: ProductDTO) => {
    return {
      uniqueId: product.uniqueId,
      variants: product.variants.map((variant) => ({
        SellStartDate: variant.SellStartDate,
        brand: variant.brand,
        bridge: variant.bridge,
        color: variant.vColor ? variant.vColor[0] : "",
        eye_size: variant.eye_size,
        gender: variant.gender,
        id: variant.id,
        images: variant.images
          ? JSON.parse(variant.images)
          : (variant as any).mimages
            ? JSON.parse((variant as any).mimages)
            : [],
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
      })),
    } as any;
  }, []);

  /**
   * Maps contact lens product data to ensure images are parsed.
   */
  const mapContactData = useCallback((product: ProductDTO) => {
    const mappedproduct = { ...product };
    mappedproduct.variants = product.variants.map((variant) => {
      const mappedVariant = { ...variant };
      mappedVariant.images = variant.images
        ? JSON.parse(variant.images)
        : (variant as any).mimages
          ? JSON.parse((variant as any).mimages)
          : [];
      return mappedVariant;
    });
    return mappedproduct;
  }, []);

  /**
   * Scrolls the carousel to the right.
   */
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

  /**
   * Scrolls the carousel to the left.
   */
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

  /**
   * Function used to reset the scroll and arrow states.
   */
  const resetScroll = useCallback(() => {
    setLeftActive(false);
    setRightActive(products.length > 4);

    if (carouselRef.current) {
      carouselRef.current.style.scrollBehavior = "auto";
      carouselRef.current.scrollLeft = 0;
      carouselRef.current.style.removeProperty("scroll-behavior");
    }
  }, [products]);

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
    <div className={`${style.productsWrapper}`}>
      {leftActive && (
        <Button
          className={`${style.arrow} ${style.left}`}
          onClick={leftBtnClick}
        ></Button>
      )}
      {rightActive && (
        <Button
          className={`${style.arrow} ${style.right}`}
          onClick={rightBtnClick}
        ></Button>
      )}

      <Grid ref={carouselRef} container className={style.productsContainer}>
        {!products.length && <ProductCarouselSkeleton count={5} />}
        {products &&
          products.map((product: ProductDTO) => {
            const variantColors = getVariantColor(product.variants);
            return (
              <Grid
                className={`${style.productsCard} ${productClassName}`}
                key={product.uniqueId}
                item
              >
                {alignment === "Contacts" ? (
                  <Contacts
                    product={mapContactData(product)}
                    variantColors={variantColors}
                    isOtc={isOtc}
                    applyImgBGColor={applyImgBGColor}
                    carouselRef={carouselRef}
                  />
                ) : (
                  <Frames
                    product={mapFrameData(product)}
                    variantColors={variantColors}
                    carouselRef={carouselRef}
                  />
                )}
              </Grid>
            );
          })}
      </Grid>
    </div>
  );
}

const ProductSection = (props: { hideShopNow?: boolean, selectedAlignment?: "Eyeglasses" | "Sunglasses" | "Contacts" }) => {
  const router = useRouter();
  const { t } = useTranslation();
  const [alignment, setAlignment] = useState<
    "Eyeglasses" | "Sunglasses" | "Contacts"
  >(props.selectedAlignment || "Eyeglasses");
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: "Eyeglasses" | "Sunglasses" | "Contacts"
  ) => {
    setAlignment(newAlignment);
  };

  const [eyeglasses, setEyeglasses] = useState<any[]>([]);
  const [sunglasses, setSunglasses] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);

  const getUnbxdSunglassesData = async () => {
    if (sunglasses && sunglasses.length) {
      setProducts(sunglasses || []);
      return;
    }
    try {
      const products = await getProducts(
        1,
        12,
        true,
        "vHasHisResImage:true",
        true,
        `categoryPath:"HomePage>Sunglasses"`
      );
      setSunglasses(products?.data?.response?.products || []);
      setProducts(products?.data?.response?.products || []);
    } catch (err) {
      setSunglasses([]);
      console.log("Error while fetching Unbxd API: ", err);
    }
  }

  const getUnbxdEyeglassesData = async () => {
    if (eyeglasses && eyeglasses.length) {
      setProducts(eyeglasses || []);
      return;
    }
    try {
      const products = await getProducts(
        1,
        12,
        true,
        "vHasHisResImage:true",
        true,
        `categoryPath:"HomePage>Eyeglasses"`
      );
      setEyeglasses(products?.data?.response?.products || []);
      setProducts(products?.data?.response?.products || []);
    } catch (err) {
      setEyeglasses([]);
      console.log("Error while fetching Unbxd API: ", err);
    }
  }

  const getUnbxdContactsData = async () => {
    if (contacts && contacts.length) {
      setProducts(contacts || []);
      return;
    }
    try {
      const products = await getProducts(
        1,
        12,
        true,
        undefined,
        true,
        `categoryPath:"HomePage>Contacts"`
      );
      setContacts(products?.data?.response?.products || []);
      setProducts(products?.data?.response?.products || []);
    } catch (err) {
      setContacts([]);
      console.log("Error while fetching Unbxd API: ", err);
    }
  }

  useEffect(() => {
    switch (alignment) {
      case "Eyeglasses":
        getUnbxdEyeglassesData();
        break;
      case "Sunglasses":
        getUnbxdSunglassesData();
        break;
      case "Contacts":
        getUnbxdContactsData();
        break;
      default:
        break;
    }
  }, [alignment]);

  return (
    <>
      <Box className={style.toggleButtonWrapper}>
        <div className={`${style.toogleContainer} ${props.hideShopNow ? style.centerAlign : ""}`}>
          <StyledToggleButtonGroup
            value={alignment}
            exclusive
            onChange={handleChange}
          >
            <ToggleButton className={style.toggleBtn} value="Eyeglasses">
              {t("nav.Eyeglasses")}
            </ToggleButton>
            <ToggleButton className={style.toggleBtn} value="Sunglasses">
              {t("nav.Sunglasses")}
            </ToggleButton>
            <ToggleButton className={style.toggleBtn} value="Contacts">
              {t("nav.Contacts")}
            </ToggleButton>
          </StyledToggleButtonGroup>
          <Link
            className={style.link}
            href={
              alignment == "Contacts"
                ? "/catalog/contacts/"
                : alignment == "Eyeglasses"
                  ? "/catalog/eyeglasses/"
                  : "/catalog/sunglasses/"
            }
          >
            {t("HOME_PAGE.VIEW_ALL") + " >"}
          </Link>
        </div>
        <ProductCarousel products={products} alignment={alignment} />
        {!props.hideShopNow && <Button
          className={style.appointmentBtn}
          aria-label="BookEyeExam"
          tabIndex={0}
          onClick={() =>
            router.push(
              alignment == "Contacts"
                ? "/catalog/contacts/"
                : alignment == "Eyeglasses"
                  ? "/catalog/eyeglasses/"
                  : "/catalog/sunglasses/"
            )
          }
          data-testid="BookEyeExam"
        >
          <span>{t("HEADER.SHOP_NOW")}</span>
        </Button>}
      </Box>
    </>
  );
};

export default ProductSection;
