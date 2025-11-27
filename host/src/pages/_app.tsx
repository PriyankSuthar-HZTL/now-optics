import { Provider } from "react-redux";
import Script from "next/script";
import NextApp from "next/app";
import { SessionProvider } from "next-auth/react";
import "../../../assets/styles/globals.scss";
import type { AppContext, AppProps } from "next/app";
import "../language/i18n";
import { store } from "@/store/store";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { StoreAddressType } from "@/types/SideBar.types";
import { getPublicEnv } from "@/utils/common.utils";
import {
  COLOR_KEYS,
  COLOR_ROOT_NAMES,
  SO_COLOR,
} from "@/constants/color.constants";
import { BRAND } from "@/constants/common.constants";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import { ReactPlugin } from "@microsoft/applicationinsights-react-js";
import { attachEnvToWindow } from "@/utils/env.utils";
import { initializeAppInsights } from "@/utils/appInsights.utils";
import {
  SET_TENANT_DETAILS,
  TENANT_DETAILS,
} from "@/constants/tenant.constants";
import ApplicationWrapper from "../components/applicationWrapper/applicationWrapper";
import {
  getTenantDetailsClientSide,
  getTenantDetailsFromReq,
  isEnableForTenant,
  setTenantDetailsInCookieArgs,
} from "@/utils/tenant.utils";
import Head from "next/head";
import { ITenantDetails } from "@/types/tenant.types";
import TenantError from "@/components/TenantError/TenantError";
import { getTenantDetailsService } from "@/service/tenantDetails.service";
import { serialize } from "cookie";

// Extend the Window interface to include LogRocket
declare global {
  interface Window {
    LogRocket?: any;
  }
}

var reactPlugin = new ReactPlugin();

type AppWithTenantProps = AppProps & {
  initialData: any;
  tenantDetails: ITenantDetails;
};

function AppWithTenant({
  Component,
  pageProps: { session, ...pageProps },
  initialData,
  tenantDetails,
}: AppWithTenantProps) {
  if (tenantDetails) {
    SET_TENANT_DETAILS(tenantDetails);
    if (tenantDetails?.defaultWebStoreNumber) {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "defaultStoreNumber",
          tenantDetails?.defaultWebStoreNumber.toString()
        );
      }
    }
  }

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isCDCView, setIsCDCView] = useState(false);
  const [storeData, setStoreData] = useState<StoreAddressType | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [envData, setEnvData] = useState<any>(null);
  const [isEnvReady, setIsEnvReady] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.body.classList.add(BRAND.SO);
      const { Primary, Secondary, Tertiary } = tenantDetails?.Color;
      const root = document.documentElement;
      root.style.setProperty("--primary-color", Primary);
      root.style.setProperty("--secondary-color", Secondary);
      root.style.setProperty("--tertiary-color", Tertiary);
    }
  }, [router.asPath]);

  useEffect(() => {
    if (initialData && Object.entries(initialData).length > 0) {
      // check if NEXT_PUBLIC_RECAPTCHA_ENABLE is present if there add it to window object
      attachEnvToWindow(initialData);
      setEnvData(initialData);
      setIsEnvReady(true);
    }
  }, [initialData]);

  useEffect(() => {
    const handleRouteChange = () => {
      setLoading(true);
    };

    const handleRouteChangeComplete = () => {
      setLoading(false);
    };

    router.events.on("routeChangeStart", handleRouteChange);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);

    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
    };
  }, []);

  useEffect(() => {
    if (!envData) return;
    try {
      const enableAppInsights =
        envData && envData?.NEXT_PUBLIC_AZURE_APP_INSIGHTS_ENABLE === "true";
      if (enableAppInsights) {
        initializeAppInsights(
          process.env.NEXT_PUBLIC_APP_INSIGHT as string,
          reactPlugin
        );
      }
    } catch (err) {
      console.log("Unable to load azure app insight", err);
    }
  }, [envData]);

  const updateNetworkStatus = () => {
    setIsOnline(navigator.onLine);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.ononline = updateNetworkStatus;
      window.onoffline = updateNetworkStatus;
    }
  }, []);

  return (
    <>
      <Head>
        <link
          rel="icon"
          href={tenantDetails.faviconURL}
          type="image/png"
          sizes="32x32"
        />
      </Head>
      <Provider store={store}>
        {/* TODO: checking token update in every 5 min */}
        <RuntimeVarContext.Provider value={envData}>
          <SessionProvider session={session} refetchOnWindowFocus={false}>
            <ApplicationWrapper
              Component={Component}
              pageProps={pageProps}
              loading={loading}
              storeData={storeData}
              setStoreData={setStoreData}
              isCDCView={isCDCView}
              setIsCDCView={setIsCDCView}
              isEnvReady={isEnvReady}
              tenantDetails={tenantDetails}
            />
          </SessionProvider>
        </RuntimeVarContext.Provider>
      </Provider>
      {process.env.NEXT_PUBLIC_LOG_ROCKET_ENABLE == "true" &&
        typeof window !== "undefined" &&
        isEnableForTenant(tenantDetails) && (
          <>
            <Script
              src="https://cdn.lgrckt-in.com/LogRocket.min.js"
              crossOrigin="anonymous"
              async
            ></Script>
            <Script defer id="logrocket-init">
              {window.LogRocket &&
                window.LogRocket.init("pfsqfk/now-optics-so")}
            </Script>
          </>
        )}
    </>
  );
}

export default function App(props: AppWithTenantProps) {
  if (props.tenantDetails === null || props.tenantDetails === undefined) {
    return <TenantError />;
  } else {
    return <AppWithTenant {...props} />;
  }
}

App.getInitialProps = async (appContext: AppContext) => {
  const initialData = getPublicEnv();

  // Call the page's `getInitialProps` if it exists
  const appProps = await NextApp.getInitialProps(appContext);

  let tenantDetails: any = TENANT_DETAILS;
  if (typeof window !== "undefined") {
    tenantDetails = getTenantDetailsClientSide();
  } else {
    tenantDetails = getTenantDetailsFromReq(appContext.ctx.req);

    if (!Object.keys(tenantDetails).length) {
      tenantDetails =
        (await getTenantDetailsService(process.env.TENANT_URL!)) ?? {};
    }
  }

  if (!Object.keys(tenantDetails).length) {
    tenantDetails = null;
  }

  if (tenantDetails) {
    if (appContext.ctx.res) {
      appContext.ctx.res.setHeader(
        "Set-Cookie",
        serialize(...setTenantDetailsInCookieArgs(tenantDetails))
      );
    }
    SET_TENANT_DETAILS(tenantDetails);
  }

  return {
    ...appProps,
    initialData,
    tenantDetails,
  };
};
