import { useDispatch, useSelector } from "react-redux";

import { ProductDTO } from "@/types/ProductSearch.types";
import { cartSlice } from "@root/host/src/store/reducer/cartReducer";
import { rootSlice } from "@root/host/src/store/reducer/reducer";
import { store } from "@root/host/src/store/store";
type RootState = ReturnType<typeof store.getState>;
const { setProducts, setProductOnPage, resetProductOnPage, setAutoSuggest, setTotalProductCount, setLoading, setCloseDrawer } = rootSlice.actions;
const { setCart } = cartSlice.actions;
export function useStore() {
  const productOnPage = useSelector((state: RootState) => state.root.productOnPage);
  const autoSuggest = useSelector((state: RootState) => state.root.autoSuggest);
  const totalProductCount = useSelector((state: RootState) => state.root.totalProductCount);
  const loading = useSelector((state: RootState) => state.root.loading);
  const closeDrawer = useSelector((state: RootState) => state.root.closeDrawer);
  const cart = useSelector((state: RootState) => state.cart.cart);
  const dispatch = useDispatch();
  return {
    products: Object.values(productOnPage)?.flat() as ProductDTO[],
    cart,
    autoSuggest,
    totalProductCount,
    loading,
    closeDrawer,
    setCart: (cart: any) => dispatch(setCart(cart)),
    setProducts: (products: ProductDTO[]) => dispatch(setProducts(products)),
    setAutoSuggest: (autoSuggest: string[]) => dispatch(setAutoSuggest(autoSuggest)),
    setTotalProductCount: (totalProductCount: number) => dispatch(setTotalProductCount(totalProductCount)),
    setLoading: (loading: boolean) => dispatch(setLoading(loading)),
    setCloseDrawer: (loading: boolean) => dispatch(setCloseDrawer(loading)),
    setProductOnPage: (products: ProductDTO, page: string) => dispatch(setProductOnPage({ page, products })),
    resetProductOnPage: () => dispatch(resetProductOnPage())
  };
}
