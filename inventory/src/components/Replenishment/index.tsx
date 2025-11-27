import useAxiosLoader from "../../hooks/useAxiosLoader";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import Replenishment from "./Replenishment";


const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function ReplenishmentIndex() {
  const loading = useAxiosLoader();

  return (
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <Replenishment />
      </SnackBarProvider>
  );
}
