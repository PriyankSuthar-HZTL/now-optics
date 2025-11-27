import dynamic from "next/dynamic";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { FunctionComponent } from "react";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import InsuranceCarrierCredentials from "./InsuranceCarrierCredentials";


const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function InsuranceCarrierCredentialsIndex() {
  const loading = useAxiosLoader();

  return (
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <InsuranceCarrierCredentials />
      </SnackBarProvider>
  );
}
