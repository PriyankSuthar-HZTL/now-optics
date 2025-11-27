import Footer from "@/components/footer/Footer";
import "../../../../assets/styles/globals.scss";
import "../../language/i18n";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import React, { useEffect, useState } from "react";
import NextNProgress from "nextjs-progressbar";
import { useRouter } from "next/router";
import BackdropLoader from "@/components/backdrop_loader/BackdropLoader";
import { StoreAddressType } from "@/types/SideBar.types";
import Head from "next/head";
import {
  checkGuidedSalesEnableForState,
  getStateFromGoogleAPI,
  getLocationFromLocalStorage,
} from "@/utils/common.utils";
import PPCPage from "../../pages/ppc/[[...slug]]";
import useRefetchSession from "@/hooks/useRefetchSession";
import SocialPage from "../../pages/social/[[...slug]]";
import AppHeader from "@/components/appHeader/AppHeader";
import { USER_TYPE } from "@/constants/common.constants";
import StartPage from "../../pages/prescription-renewal/start";
import { HasInHousePxsContextProvider } from "@/contexts/ HasInHousePxs/ HasInHousePxsContext";
import GuidedSales from "@/components/guided-sales/GuidedSales";
import BrandTransitionModal from "@/components/brandTransitionModal/BrandTransition";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import { getSessionDetails } from "@/utils/session.utils";
import {
  mapTenantMenuData,
  setTenantDetailsInCookieClient,
} from "@root/host/src/utils/tenant.utils";
import { GetMenuData } from "@/service/common.service";
import { ITenantMenu } from "@/types/tenant.types";
import AiChatBot from "../aiChatBot";

const ApplicationWrapper = React.memo(
  ({
    Component,
    pageProps,
    loading,
    storeData,
    setStoreData,
    isCDCView,
    setIsCDCView,
    isEnvReady,
    tenantDetails,
  }: any) => {
    useRefetchSession();
    const router = useRouter();
    const [canonicalUrl, setCanonicalUrl] = React.useState("");
    const [userType, setUserType] = useState("");
    const env = React.useContext(RuntimeVarContext);
    const [crawlingDisable, setCrawlingDisable] = useState(false);
    const [isGuidedSalesAgentEnabled, setIsGuidedSalesAgentEnabled] =
      useState(false);

    React.useEffect(() => {
      if (typeof window !== "undefined") {
        const path = window.location.pathname;
        const canonicalUrl = `${window?.location.origin}${
          path ? path.split("?")[0] : ""
          }`;
        setCanonicalUrl(canonicalUrl);
        const hostName = window.location.hostname;
        if (hostName !== "www.stantonoptical.com") {
          setCrawlingDisable(true);
        }
      }
    }, [router.pathname]);

    const [menuItems, setMenuItems] = useState<ITenantMenu>();

    React.useEffect(() => {
      const getMenuData = async () => {
        try {
          const { menuData, tenantDetailsValue } = await GetMenuData(
            tenantDetails.tenantId
          );
          if (menuData) {
            setMenuItems(mapTenantMenuData(menuData));
          }
          setTenantDetailsInCookieClient(tenantDetailsValue);
        } catch (e) {
          console.error(e);
        }
      };
      getMenuData();
    }, [tenantDetails.tenantId]);

    React.useEffect(() => {
      // load script
      // `https://www.google.com/recaptcha/enterprise.js?render=${process.env.NEXT_PUBLIC_APP_GOOGLE_CAPTCHA_SITE_KEY}`
      if (env?.NEXT_PUBLIC_RECAPTCHA_ENABLE === "true") {
        const script = document.createElement("script");
        script.src = `https://www.google.com/recaptcha/enterprise.js?render=${process.env.NEXT_PUBLIC_APP_GOOGLE_CAPTCHA_SITE_KEY}`;
        script.async = true;
        document.body.appendChild(script);
        return () => {
          document.body.removeChild(script);
        };
      }
    }, [env?.NEXT_PUBLIC_RECAPTCHA_ENABLE]);

    // NOTE : [ADO - 6420] To remove location from local storage if user is associate
    useEffect(() => {
      let sessionData = getSessionDetails() as any;
      sessionData = JSON.parse(sessionData ? sessionData : "{}");
      const userType = sessionData?.user?.authData?.userType;

      if (userType === USER_TYPE.ASSOCIATE) {
        localStorage.removeItem("location");
      }
    }, [typeof window !== "undefined" && getSessionDetails()]);

    useEffect(() => {
      const getUserStateCode = async () => {
        const location = getLocationFromLocalStorage();
        if (location?.latitude && location.longitude) {
          const state = await getStateFromGoogleAPI();
          if (state) {
            const guidedSalesEnable = (await checkGuidedSalesEnableForState(
              state as string
            )) as boolean;
            setIsGuidedSalesAgentEnabled(guidedSalesEnable);
          }
        } else {
          setIsGuidedSalesAgentEnabled(true);
        }
      };
      let sessionData = getSessionDetails() as any;
      sessionData = JSON.parse(sessionData ? sessionData : "{}");
      const userType = sessionData?.user?.authData?.userType;
      if (!isEnvReady) {
        return;
      }
      if (
        typeof window !== "undefined" &&
        userType !== USER_TYPE.ASSOCIATE &&
        window?.NEXT_PUBLIC_GUIDED_SALE_ENABLE === "true"
      ) {
        getUserStateCode();
      } else if (
        typeof window !== "undefined" &&
        userType === USER_TYPE.ASSOCIATE
      ) {
        setIsGuidedSalesAgentEnabled(true);
      }
    }, [typeof window !== "undefined" && getSessionDetails(), isEnvReady]);

    return (
      <>
        <Head>
          {crawlingDisable ? (
            <meta name="robots" content="noindex, nofollow" />
          ) : (
            <meta name="robots" content="index, follow" />
          )}
          <link rel="canonical" href={canonicalUrl} />
        </Head>
        {/* TODO: We will find a generic solution for header footer removal */}
        {pageProps?.support ? (
          <Component {...pageProps} tenantDetails={tenantDetails} />
        ) : pageProps?.rxRenewal ? (
          <StartPage {...pageProps} tenantDetails={tenantDetails} />
        ) : (
          <>
            <SnackBarProvider>
              <HasInHousePxsContextProvider>
                <AppHeader
                  tenantDetails={tenantDetails}
                  menuItems={menuItems as ITenantMenu}
                  onLogout={() => {
                    setStoreData(null);
                    setIsCDCView(false);
                  }}
                  handleStore={(store: StoreAddressType | null) =>
                    setStoreData(store)
                  }
                  handleCDCView={(view: boolean) => {
                    setIsCDCView(view);
                  }}
                  storeData={storeData}
                  isCDCView={isCDCView}
                  setUserType={setUserType}
                />

                <BackdropLoader openLoader={loading} />
                {env?.NEXT_PUBLIC_AI_CHATBOT_ENABLE === "true" &&
                  userType !== USER_TYPE.ASSOCIATE && !pageProps?.ppc && (
                    <AiChatBot
                      setIsGuidedSalesAgentEnabled={
                        setIsGuidedSalesAgentEnabled
                      }
                      isGuidedSalesAgentEnabled={isGuidedSalesAgentEnabled}
                    />
                  )}
                {isGuidedSalesAgentEnabled &&
                  userType === USER_TYPE.ASSOCIATE && (
                    <GuidedSales
                      userType={userType}
                      env={env}
                      setIsGuidedSalesAgentEnabled={
                        setIsGuidedSalesAgentEnabled
                      }
                    />
                  )}
                <Component
                  {...pageProps}
                  menuItems={menuItems as ITenantMenu}
                  tenantDetails={tenantDetails}
                />
                <NextNProgress />
                <Footer menuItems={menuItems as ITenantMenu} />
              </HasInHousePxsContextProvider>
            </SnackBarProvider>
          </>
        )}

        <BrandTransitionModal tenantDetails={tenantDetails} />
      </>
    );
  }
);

ApplicationWrapper.displayName = "ApplicationWrapper";
export default ApplicationWrapper;
