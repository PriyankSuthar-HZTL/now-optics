import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import OrderSummary from "./OrderSummary";

export const OrderSummaryIndex = () => {
  return (
    <SnackBarProvider>
      <OrderSummary />
    </SnackBarProvider>
  );
};

export default OrderSummaryIndex;
