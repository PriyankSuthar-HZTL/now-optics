import React from "react";
import dynamic from "next/dynamic";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useRouter } from "next/router";
import { FunctionComponent } from "react";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
import RemakeExchange from "./RemakeExchange";
const RemakeExchangeP = () => {
  const router = useRouter();
  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <RemakeExchange />
    </SnackBarProvider>
  );
};

export default RemakeExchangeP;
