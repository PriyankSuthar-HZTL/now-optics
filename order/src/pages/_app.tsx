import type { AppProps } from "next/app";
import "../../../assets/styles/globals.scss";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

function App({ Component, pageProps }: AppProps) {
  return (
    <SnackBarProvider>
      <Component {...pageProps} />
    </SnackBarProvider>
  );
}

export default App;
