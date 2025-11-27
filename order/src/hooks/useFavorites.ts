import { useFavoritesContext } from "@/contexts/Favorites/FavoritesContext";
import { useFramesItemContext } from "@/contexts/Frames/frameContext";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useUserContext } from "@/contexts/user/user.context";
import {
  addProductToFavourite,
  deleteProductToFavourite,
} from "@/service/productSearch.view";
import { VariantItem } from "@/types/catalog.type";
import { VariantDTO } from "@/types/ProductSearch.types";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  decrementCount,
  incrementCount,
} from "@root/host/src/store/reducer/favorite-products";
import { useAppDispatch } from "@root/host/src/store/useStore";
import { useMemo } from "react";

interface IUseFavorites {
  isProductInFavorites: boolean;
  addToFavorites: (captchaToken?: string) => Promise<void>;
  removeFromFavorites: (captchaToken?: string) => Promise<void>;
  isUserAnAssociate: boolean;
}

const FAVORITES_LS_KEY = "user-favorites";

type VariantItemWithSQ = VariantItem & Pick<VariantDTO, "sale_quantity">;

export const useFavorites = (
  variant: VariantItem,
  isContactLens: boolean = false,
  isOtc: boolean = false
): IUseFavorites => {
  const { user, isUser } = useUserContext();
  const { product } = useFramesItemContext();

  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const dispatch = useAppDispatch();
  const isUserLoggedIn: boolean = Object.keys(user).length > 0;

  const { favorites, setFavorites } = useFavoritesContext();

  const updateFavorites = (data: string[] | VariantItem[]): void => {
    setFavorites(data);
    localStorage.setItem(FAVORITES_LS_KEY, JSON.stringify(data));
  };

  const getVariantId = () => {
    if (isContactLens || isOtc) return variant.id;
    return variant.variantId;
  };

  const getVariantNumber = () => {
    if (isContactLens || isOtc) return variant.id;
    return variant.variantNumber;
  };

  const getVarientWithMostSaleQuantity = () => {
    const variants = product.variants
      .filter(
        (v) =>
          !v.vTitle?.toLowerCase().includes("diagnostic") //ADO-8950 - Exclude diagnostic items
      )
      .sort(
        (a, b) =>
          parseInt((a as VariantItemWithSQ)?.sale_quantity ?? "0") -
          parseInt((b as VariantItemWithSQ)?.sale_quantity ?? "0")
      );
  
    return variants[variants.length - 1] ?? null;
  };

  const like = (data: string | VariantItem): void => {
    const favoritesList =
      JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) as string) || [];

    if (typeof data === "string") {
      updateFavorites([...favoritesList, data]);
    } else {
      const likedProduct = { ...data, addedOn: new Date().toISOString() };
      updateFavorites([...favoritesList, likedProduct]);
    }

    dispatch(incrementCount());
  };

  const unlike = (variantNumber: string): void => {
    const favoritesList =
      JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) as string) || [];

    updateFavorites(
      favoritesList.filter((fav: any) =>
        isUserLoggedIn
          ? fav !== variantNumber
          : fav.variantNumber !== variantNumber
      )
    );
    dispatch(decrementCount());
  };

  const patientIsProductInFavorites = useMemo(() => {
    const favoritesList =
      JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) as string) || [];

    if (isContactLens) {
      // This is only required for contact lenses and not Otc products as Otc products do not have varients.
      const varientWithMostSaleQuantity = getVarientWithMostSaleQuantity();
      return favoritesList.includes(
        varientWithMostSaleQuantity
          ? varientWithMostSaleQuantity.variantId
          : variant.id
      );
    }

    if (isOtc) return favoritesList.includes(variant.id);

    return favoritesList.includes(variant.variantNumber);
  }, [variant, favorites, product]);

  const guestIsProductInFavorites = useMemo(() => {
    const favoritesList: VariantItem[] =
      JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) as string) || [];

    if (isContactLens || isOtc) {
      const isInFavorites = favoritesList.find(
        (item) => item.id === variant.id
      );
      return isInFavorites !== undefined;
    }

    const isInFavorites = favoritesList.find(
      (item) => item.variantNumber === variant.variantNumber
    );
    return isInFavorites !== undefined;
  }, [variant, favorites]);

  const isProductInFavorites = useMemo(() => {
    if (isUserLoggedIn) return patientIsProductInFavorites;
    else return guestIsProductInFavorites;
  }, [variant, favorites]);

  const onRequestError = (error: any): void =>
    showSnackBar(
      error.response
        ? error.response?.data?.Error?.Description
        : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
      SNACKBAR_COLOR_TYPE.ERROR as AlertColor
    );

  const patientAddToFavorites = async (
    captchaToken?: string
  ): Promise<void> => {
    if (isProductInFavorites) return;

    try {
      let token = captchaToken;
      if (typeof token !== "string") {
        token = await fetchRecaptchaToken("add_to_favorites");
      }

      // This is only required for contact lenses and not Otc products as Otc products do not have varients.
      const varientWithMostSaleQuantity = isContactLens
        ? getVarientWithMostSaleQuantity()
        : null;

      const variantId = getVariantId();
      const variantNumber = getVariantNumber();

      addProductToFavourite(
        user.PatientId as string,
        variantId,
        user.StoreId as string,
        isContactLens && varientWithMostSaleQuantity
          ? varientWithMostSaleQuantity.variantId
          : variantNumber,
        token,
        isOtc || isContactLens
      );
      like(
        isContactLens && varientWithMostSaleQuantity
          ? varientWithMostSaleQuantity.variantId
          : getVariantNumber()
      );
    } catch (err) {
      onRequestError(err as any);
    }
  };

  const guestAddToFavorites = (): void => {
    if (!isProductInFavorites) like(variant);
  };

  const addToFavorites = async (captchaToken?: string): Promise<void> => {
    if (isUserLoggedIn) patientAddToFavorites(captchaToken);
    else guestAddToFavorites();
  };

  const patientRemoveFromFavorites = async (
    captchaToken?: string
  ): Promise<void> => {
    if (!isProductInFavorites) return;

    let token = captchaToken;
    if (typeof token !== "string") {
      token = await fetchRecaptchaToken("add_to_favorites");
    }
    try {
      // This is only required for contact lenses and not Otc products as Otc products do not have varients.
      const varientWithMostSaleQuantity = isContactLens
        ? getVarientWithMostSaleQuantity()
        : null;

      const variantNumber = getVariantNumber();
      deleteProductToFavourite(
        isContactLens && varientWithMostSaleQuantity
          ? varientWithMostSaleQuantity.variantId
          : variantNumber,
        token,
        isOtc || isContactLens
      );
      unlike(
        isContactLens && varientWithMostSaleQuantity
          ? varientWithMostSaleQuantity.variantId
          : getVariantNumber()
      );
    } catch (err) {
      onRequestError(err as any);
    }
  };

  const guestRemoveFromFavorites = (): void => {
    if (isProductInFavorites) unlike(variant.variantNumber);
  };

  const removeFromFavorites = async (captchaToken?: string): Promise<void> => {
    if (isUserLoggedIn) patientRemoveFromFavorites(captchaToken);
    else guestRemoveFromFavorites();
  };

  return {
    isProductInFavorites,
    isUserAnAssociate: isUser.associate,

    addToFavorites,
    removeFromFavorites,
  };
};
