import type { AppProps } from "next/app";
import "@root/assets/styles/globals.scss";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function App({ Component, pageProps }: AppProps) {
  const loading = useAxiosLoader();
  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <Component {...pageProps} />
    </SnackBarProvider>
  );
}
