import { VTO_PRODUCT_DEFAULT } from "@/constants/vto.constants";
import {
  TVTOModalStep,
  VTOContextDTO,
  VTOContextProps,
  VTO_MODAL_STEP_1,
} from "@/types/vto.types";
import { createContext, useState } from "react";

export const VTO_CONTEXT_DEFAULTS: VTOContextDTO = {
  currentProductVariant: 0,
  currentProduct: VTO_PRODUCT_DEFAULT,
  modalOpen: false,
  modalStep: VTO_MODAL_STEP_1,
  handleCurrentProductVariant: (_) => { },
  handleCurrentProduct: (_) => { },
  handleModalOpen: (_) => { },
  handleModalStep: (_) => { },
};
export const VTOContext = createContext<VTOContextDTO>(VTO_CONTEXT_DEFAULTS);

export const VTOContextProvider = ({ children }: VTOContextProps) => {
  const [currentProduct, setCurrentProduct] = useState<
    VTOContextDTO["currentProduct"]
  >(VTO_CONTEXT_DEFAULTS.currentProduct);

  const [modalOpen, setModalOpen] = useState<VTOContextDTO["modalOpen"]>(
    VTO_CONTEXT_DEFAULTS.modalOpen,
  );

  const [modalStep, setModalStep] = useState<TVTOModalStep>(
    VTO_CONTEXT_DEFAULTS.modalStep,
  );

  const [currentProductVariant, setCurrentProductVariant] = useState<
    VTOContextDTO["currentProductVariant"]
  >(VTO_CONTEXT_DEFAULTS.currentProductVariant);


  const handleCurrentProduct: VTOContextDTO["handleCurrentProduct"] = (
    prod,
  ) => {
    setCurrentProduct(prod);
  };

  const handleCurrentProductVariant: VTOContextDTO["handleCurrentProductVariant"] =
    (variant) => {
      if (variant < 0) {
        setCurrentProductVariant(0);
        return;
      }

      const last_variant = currentProduct.variants.length - 1;
      if (variant > last_variant) {
        setCurrentProductVariant(last_variant);
        return;
      }

      setCurrentProductVariant(variant);
    };

  const handleModalOpen: VTOContextDTO["handleModalOpen"] = (isModalOpen) => {
    setModalOpen(isModalOpen);
  };

  const handleModalStep: VTOContextDTO["handleModalStep"] = (modalStep) => {
    setModalStep(modalStep);
  };

  const CONTEXT_VALUE: VTOContextDTO = {
    currentProduct,
    modalOpen,
    modalStep,
    currentProductVariant,
    handleCurrentProduct,
    handleModalOpen,
    handleCurrentProductVariant,
    handleModalStep,
  };

  return (
    <VTOContext.Provider value={CONTEXT_VALUE}>{children}</VTOContext.Provider>
  );
};
