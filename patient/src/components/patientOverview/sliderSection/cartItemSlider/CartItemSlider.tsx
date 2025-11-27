import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { FunctionComponent, useEffect, useState } from "react";

import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SLIDER_CONSTANT } from "@root/host/src/constants/ImageSlider.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { ProductsDTO } from "@/types/overview.types";
import {
  CartSliderData,
  Props as ImageSliderProps,
} from "@root/host/src/types/ImageSlider.types";
import {
  getFavoritesCartItems,
  getProductRecommendations,
} from "@/service/overview.service";

import style from "./CartItemSlider.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

const ImageSlider = dynamic(() => import("host/ImageSlider"), {
  ssr: false,
}) as FunctionComponent<ImageSliderProps>;

const CartItemSlider = (props: { patientId: string }) => {
  const [carts, setCarts] = useState<CartSliderData[] | []>([]);
  const [products, setProducts] = useState<CartSliderData[] | []>([]);
  const [storeId, setStoreId] = useState<string | null>(null);

  const [canViewProductRecommendation] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PATIENT_PRODUCT_RECOMMENDATION,
    })
  ) as boolean[];

  const router = useRouter();
  const { showSnackBar } = useSnackBar();

  const getCartItems = async () => {
    getFavoritesCartItems(props?.patientId, storeId || "")
      .then((response) => {
        if (response?.status === 200) {
          const items = response?.data?.Result?.Results?.map(
            (product: ProductsDTO) => {
              return {
                price: product?.Price,
                isLiked: false,
                image: product?.ProductThumbnailImageUrl,
                id: product?.Id,
                productId: product?.ProductId,
                modelNumber: product?.ModelNumber,
                sku: product?.Sku,
                name: product?.Title,
                productCode: product?.ProductCode,
              };
            }
          );
          setCarts(items);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  const getRecommendedProducts = async () => {
    getProductRecommendations(props?.patientId, storeId || "")
      .then((response) => {
        if (response?.status === 200) {
          const items = response?.data?.Result?.Results?.map(
            (product: ProductsDTO) => {
              return {
                price: product?.Price,
                isLiked: false,
                image: product?.ProductThumbnailImageUrl,
                id: product?.Id,
                productId: product?.ProductId,
                modelNumber: product?.ModelNumber,
                sku: product?.Sku,
                name: product?.Title,
                productCode: product?.ProductCode,
              };
            }
          );
          setProducts(items);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    props?.patientId && storeId && getCartItems();
    props?.patientId &&
      storeId &&
      canViewProductRecommendation &&
      getRecommendedProducts();
  }, [props?.patientId, storeId]);

  const onAddToCart = (Id: string) => {
    const currentProduct =
      products?.find((product) => product?.id === Id) ||
      carts?.find((product) => product?.id === Id);
    const sku = currentProduct?.sku || "";
    const modelNumber = currentProduct?.modelNumber || "";
    const title = currentProduct?.name || "";
    const productCode = currentProduct?.productCode || "";

    router.push(
      {
        pathname: `/product/${generateProductLink(
          modelNumber,
          title,
          sku,
          productCode
        )}`,
        query: {
          pid: modelNumber,
          sku: sku,
        },
      },
      `/product/${generateProductLink(modelNumber, title, sku, productCode)}`
    );
  };

  return (
    <div className={style.cartSliderPatientWrapper}>
      {carts?.length > 0 && (
        <div className={style.sliderContainer}>
          {carts?.length > 0 && (
            <div className={style.sliderWrapper}>
              <h2 className={style.headingText}>Favorites</h2>
              <div className={style.sliderCards}>
                <ImageSlider
                  infinite={false}
                  slideType={SLIDER_CONSTANT.CARD_SLIDER}
                  patientCartData={carts}
                  showFavIcon={false}
                  onAddToCart={onAddToCart}
                  addToCartWrapper={style.addToCartWrapper}
                  addToCart={style.addToCart}
                />
              </div>
            </div>
          )}
          {products?.length > 0 && (
            <div className={style.sliderWrapper}>
              <h2 className={style.headingText}>Product Recommendations</h2>
              <div className={style.sliderCards}>
                <ImageSlider
                  infinite={false}
                  slideType={SLIDER_CONSTANT.CARD_SLIDER}
                  patientProductData={products}
                  showFavIcon={false}
                  onAddToCart={onAddToCart}
                  addToCartWrapper={style.addToCartWrapper}
                  addToCart={style.addToCart}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CartItemSlider;
