import dynamic from "next/dynamic";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import InsurancePlans from "./InsurancePlans";
import { FunctionComponent } from "react";
import useAxiosLoader from "../../hooks/useAxiosLoader";


const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function InsurancePlansPage() {
  const loading = useAxiosLoader();

  return (
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <InsurancePlans />
      </SnackBarProvider>
  );
}
