import useAxiosLoader from "../../hooks/useAxiosLoader";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import InsuranceCarriers from "./InsuranceCarriers";
import { FunctionComponent } from "react";
import dynamic from "next/dynamic";


const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function InsuranceCarriersPage() {
  const loading = useAxiosLoader();

  return (
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <InsuranceCarriers />
      </SnackBarProvider>
  );
}
