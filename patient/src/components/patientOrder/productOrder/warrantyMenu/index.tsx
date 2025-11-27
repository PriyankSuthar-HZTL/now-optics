import React from "react";
import dynamic from "next/dynamic";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { FunctionComponent } from "react";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
import WarrantyOrder from "./WarrantyOrder";

const WarrantyOrderP = () => {
  const loading = useAxiosLoader();
  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <WarrantyOrder />
    </SnackBarProvider>
  );
};

export default WarrantyOrderP;
