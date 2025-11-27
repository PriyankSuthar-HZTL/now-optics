import { useCallback, useContext } from "react";
import { useRouter } from "next/router";
import { VTOContext } from "@/contexts/VTO/VTOContext";
import {
  LAST_VTO_MODAL_STEP,
  TVTOModalStep,
  VTOContextDTO,
  VTO_MODAL_STEP_1,
} from "@/types/vto.types";
import { generateProductURL, getFacebookLinkForProduct } from "@/utils/socialmedia.utils";
import { useFavorites } from "./useFavorites";
import { ProductItem, VariantItem } from "@/types/catalog.type";

interface useVTOContextDTO extends VTOContextDTO {
  handleTryOnClick: (prod: ProductItem, variantIndex: number) => void;
  handleBuyNowButton: () => void
  handleModalOnClose: () => void;
  nextModalStep: () => void;
  prevModalStep: () => void;
  getCurrentVariantData: () => VariantItem;
  getFacebookShareLink: () => string;
  isProductInFavorites: boolean;
  addToFavorites: () => Promise<void>;
  removeFromFavorites: () => Promise<void>;
  isUserAnAssociate: boolean;
}

export const useVTOContext = (): useVTOContextDTO => {
  const context = useContext(VTOContext);
  const router = useRouter();

  const getCurrentVariantData = () => {
    return context.currentProduct.variants[context.currentProductVariant];
  };

  const {
    addToFavorites,
    isProductInFavorites,
    removeFromFavorites,
    isUserAnAssociate,
  } = useFavorites(getCurrentVariantData());

  const handleTryOnClick = (prod: ProductItem, variantIndex: number) => {
    context.handleCurrentProduct(prod);
    context.handleCurrentProductVariant(variantIndex);
    context.handleModalOpen(true);
  };

  const handleModalOnClose = () => {
    context.handleModalStep(VTO_MODAL_STEP_1);
    context.handleModalOpen(false);
  };

  const nextModalStep = () => {
    const nextStep = context.modalStep + 1;
    if (nextStep <= LAST_VTO_MODAL_STEP) {
      context.handleModalStep(nextStep as TVTOModalStep);
    }
  };

  const prevModalStep = () => {
    const prevStep = context.modalStep - 1;
    if (prevStep >= VTO_MODAL_STEP_1) {
      context.handleModalStep(prevStep as TVTOModalStep);
    }
  };

  const getFacebookShareLink = useCallback(() => {
    return getFacebookLinkForProduct(getCurrentVariantData());
  }, [context.currentProduct, context.currentProductVariant]);

  /** 
   * When invoking the function, will close the VTO modal and will be redirected to PDP page 
   * (if the user is in PDP already, will not be redirected). Creates a query param to delegate 
   * opening another modal (Select Lenses).
   */
  const handleBuyNowButton = () => {
    handleModalOnClose();

    const selectLensesModalDelegationQuery = { slm: 1 };
    const url: string = generateProductURL(getCurrentVariantData());
    
    router.push({ pathname: url, query: selectLensesModalDelegationQuery });
  }


  return {
    ...context,
    addToFavorites,
    getCurrentVariantData,
    getFacebookShareLink,
    handleBuyNowButton,
    handleModalOnClose,
    handleTryOnClick,
    isProductInFavorites,
    isUserAnAssociate,
    nextModalStep,
    prevModalStep,
    removeFromFavorites,
  };
};
