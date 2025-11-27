import React from "react";
import Checkout from "./Checkout";
import { SnackBarProvider } from "@root/order/src/contexts/Snackbar/SnackbarContext";

const CheckoutProviderComponent = () => {
  return (
    <>
      <SnackBarProvider>
        <Checkout />
      </SnackBarProvider>
    </>
  );
};

export default CheckoutProviderComponent;
