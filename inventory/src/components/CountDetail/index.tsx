import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import React, { FunctionComponent, useEffect, useState } from "react";
import CountDetailStore from "./CountDetailStore/CountDetailStore";
import CountDetailDC from "./CountDetailDC/CountDetailDC";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import dynamic from "next/dynamic";


const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

function CountDetailPage() {
  const loading = useAxiosLoader();
  const cdc = typeof window !== "undefined" ? localStorage?.getItem("isCDCUser") === "1" : false;
  const [cdcView, setCdcView] = useState(cdc);
  const [hydrationLoading, setHydrationLoading] = useState(true);

  useEffect(() => {
    setCdcView(localStorage?.getItem("isCDCUser") === "1");
  }, [cdc]);

  useEffect(() => {
    setHydrationLoading(false);
  }, []);

  return (

      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        {!hydrationLoading && (cdcView ? <CountDetailDC /> : <CountDetailStore />)}
      </SnackBarProvider>
  );
}

export default CountDetailPage;
