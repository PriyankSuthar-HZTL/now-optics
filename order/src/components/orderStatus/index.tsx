import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import CheckOrderStatus from "./CheckOrderStatus";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import useLanguageTranslation from "@root/host/src/hooks/useLanguageTranslation";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const OrderStatus = () => {
  const loading = useAxiosLoader();
  useLanguageTranslation();

  return (
    <>
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <CheckOrderStatus />
      </SnackBarProvider>
    </>
  );
};

export default OrderStatus;
