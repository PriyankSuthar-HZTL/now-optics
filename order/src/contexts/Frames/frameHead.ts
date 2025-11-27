import React from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useFramesItemContext } from "./frameContext";
import { useFrameHover } from "@/hooks/useFrameHover";

interface Return {
  headRef: React.RefObject<HTMLAnchorElement>;
  isProductInFavorites: boolean;
  isVisible: boolean | null;

  addToFavorites: (captchaToken?: string) => Promise<void>;
  removeFromFavorites: (captchaToken?: string) => Promise<void>;
}

export const useFramesHead = (
  isContactLens: boolean = false,
  isOtc: boolean = false
): Return => {
  const { selectedVariant: variant } = useFramesItemContext();

  const { isProductInFavorites, addToFavorites, removeFromFavorites } =
    useFavorites(variant, isContactLens, isOtc);

  const headRef = React.useRef<HTMLAnchorElement>(null);
  const isVisible: boolean | null = useFrameHover({
    elementRef: headRef,
    options: { root: null, threshold: 1.0 },
  });

  return {
    headRef,
    isProductInFavorites,
    isVisible,

    addToFavorites,
    removeFromFavorites,
  };
};
