import type { AppProps } from "next/app";
import "../../../assets/styles/globals.scss";
import { SnackBarProvider } from "@/contexts/SnackbarContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SnackBarProvider>
      <Component {...pageProps} />
    </SnackBarProvider>
  );
}
