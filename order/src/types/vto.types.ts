import { ProductItem } from "./catalog.type";

export const VTO_MODAL_STEP_1 = 1;
export const VTO_MODAL_STEP_2 = 2;
export const LAST_VTO_MODAL_STEP = VTO_MODAL_STEP_2;

export type TVTOModalStep =
  | typeof VTO_MODAL_STEP_1
  | typeof VTO_MODAL_STEP_2;

export interface VTOContextDTO {
  currentProduct: ProductItem;
  currentProductVariant: number;
  modalOpen: boolean;
  modalStep: TVTOModalStep;
  handleCurrentProductVariant: (variant: number) => void;
  handleCurrentProduct: (prod: ProductItem) => void;
  handleModalOpen: (isOpen: boolean) => void;
  handleModalStep: (modalStep: TVTOModalStep) => void;
}

export interface VTOContextProps {
  children: React.ReactNode;
}

export interface VTOImage {
  src: string;
  dimensions: {
    width: number;
    height: number;
  };
}
