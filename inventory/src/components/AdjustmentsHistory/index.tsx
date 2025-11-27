import useAxiosLoader from "../../hooks/useAxiosLoader";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import AdjustmentsHistory from "./AdjustmentsHistory";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function AdjustmentsHistoryIndex() {
  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <AdjustmentsHistory />
      </SnackBarProvider>
  );
}
