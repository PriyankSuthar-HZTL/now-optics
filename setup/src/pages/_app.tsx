import type { AppProps } from 'next/app';
import "@root/assets/styles/globals.scss";
import { SnackBarProvider } from '@/contexts/Snackbar/SnackbarContext';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SnackBarProvider>
      <Component {...pageProps} />
    </SnackBarProvider>
  )
}

