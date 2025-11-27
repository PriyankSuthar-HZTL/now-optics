import { FunctionComponent } from "react";

import { linksPendingTrace } from "@/constants/jobTracking.constants";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import PendingTraceTabs from "./PendingTraceTabs";
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PendingTraceIndex = () => {
  const loading = useAxiosLoader();
  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <Breadcrumb links={linksPendingTrace} />
      <PendingTraceTabs />
    </SnackBarProvider>
  );
};

export default PendingTraceIndex;
