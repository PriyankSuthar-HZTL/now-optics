import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { UserContextProvider } from "@/contexts/user/user.context";
import { FavoritesContextProvider } from "@/contexts/Favorites/FavoritesContext";
import { VTOContextProvider } from "@/contexts/VTO/VTOContext";
import ProductDetailPage from "./ProductDetailPage";
import { ProductViewProps } from "@/types/productView.types";
import { VTOModal } from "../vto/VTOModal";

const PDP = (props: ProductViewProps) => {
  return (
    <>
      <SnackBarProvider>
        <UserContextProvider>
          <FavoritesContextProvider>
            <VTOContextProvider>
              <ProductDetailPage
                pid={props.pid}
                requestId={props.requestId}
                userType={props.userType}
                productDetails={props.productDetails}
              />
              <VTOModal />
            </VTOContextProvider>
          </FavoritesContextProvider>
        </UserContextProvider>
      </SnackBarProvider>
    </>
  );
};

export default PDP;
