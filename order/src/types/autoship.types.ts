import { CartOrder } from "./Cart.types";

export interface FrequencyOptionsDTO {
  frequencyLabel: string;
  frequencyValue: number;
}
export interface AutoShipSideBarPropsDTO {
  openAutoShipSideBar: boolean;
  setOpenAutoShipSideBar: (open: boolean) => void;
  setSelectedProductForAutoShip : React.Dispatch<React.SetStateAction<CartOrder | null>>;
  productData: CartOrder;
  handleContactAddQuantity: (
    productId: string,
    lineItemId: string,
    type: number,
    quantity?: number,
    product?: CartOrder
  ) => Promise<void>;
  selectedFrequency: number | null;
  cartId: string;
  userType: string;
  getCartDetails: (isContactQtyChange?: boolean) => void;
}
