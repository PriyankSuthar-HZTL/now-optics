import Link from "next/link";
import { useTranslation } from "react-i18next";
import { MOBILE_MY_ACCOUNT_ITEMS } from "@/constants/mobile-menu.constants";
import type { Props as MyAccountProps } from ".";
import sharedStyles from "../index.module.scss";
import styles from "./index.module.scss";
import { useHasInHousePxsContext } from "@/contexts/ HasInHousePxs/ HasInHousePxsContext";
import { NavItem } from "@/types/Header.types";
import { signOut } from "next-auth/react";
import { clearAllCookie } from "@/utils/cookie.utils";
import { AppEvents, SNACKBAR_COLOR_TYPE } from "@/constants/common.constants";
import { AlertColor, CircularProgress } from "@mui/material";
import {
  clearLocalStorage,
  getLocationFromGoogleAPI,
} from "@/utils/common.utils";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useRouter } from "next/router";
import React from "react";
import { useAppDispatch } from "@/store/useStore";
import { setCount } from "@/store/reducer/favorite-products";
import { ITenantMenu } from "@/types/tenant.types";

const DOCTOR_CONSULTATION_URL = "/my-account/ask-a-doctor";

interface Props extends Omit<MyAccountProps, "session"> {
  isPatient: boolean;
  menuItems: ITenantMenu;
}

export function LoggedIn({
  clearStore,
  onClose,
  isPatient,
  menuItems,
}: Readonly<Props>): React.JSX.Element {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    userHasInHousePxs: { primary: userHasInHousePxs },
  } = useHasInHousePxsContext();
  const { showSnackBar } = useSnackBar();
  const [isSigningOut, setIsSigningOut] = React.useState<boolean>(false);
  const [lang, setLang] = React.useState(i18n.language);

  React.useEffect(() => {
    setLang(i18n.language);
  }, [i18n.language]);

  const getPatientNavData = () => {
    /*
     * If user does not have in house Prescriptions it will filter My Account
     * submenu the item Ask an Eye Doctor
     */
    if (userHasInHousePxs) return MOBILE_MY_ACCOUNT_ITEMS(menuItems);

    const navigationWithoutDrConsultation: NavItem[] =
      MOBILE_MY_ACCOUNT_ITEMS(menuItems).filter(
        (item) => item.url !== DOCTOR_CONSULTATION_URL
      );

    return navigationWithoutDrConsultation;
  };

  const fetchLocation = async () => {
    const location = await getLocationFromGoogleAPI();
    if (location?.lat && location?.lng) {
    } else {
      clearStore();
    }
  };

  const onLogout = () => {
    setIsSigningOut(true);
    signOut({ redirect: false })
      .then(() => {
        localStorage.setItem("isLogout", "true");
        localStorage.removeItem("isLogout");
        clearAllCookie();
        showSnackBar(
          "Signed out successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        clearLocalStorage();
        sessionStorage.clear();
        router.replace("/");
        clearStore();
        onClose();
        dispatch(setCount(0));
        window.dispatchEvent(new Event(AppEvents.CHATBOT_LOGOUT));
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : "Something went wrong",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => setIsSigningOut(false));
    fetchLocation();
    clearStore();
  };

  return (
    <div className={styles.logged_in}>
      {isPatient && (
        <nav className={styles.logged_in__menu}>
          {getPatientNavData().map((item) => (
            <Link
              key={item.id}
              href={item.url}
              className={`${sharedStyles.link} ${sharedStyles.uppercase}`}
              onClick={onClose}
            >
              {item.name || item[('name_' + lang) as keyof NavItem] as string}
            </Link>
          ))}
        </nav>
      )}

      <button
        className={`${sharedStyles.button} ${styles.logged_in__log_out}`}
        type="button"
        onClick={onLogout}
        disabled={isSigningOut}
      >
        {isSigningOut ? (
          <CircularProgress size={15} />
        ) : (
          t("NEW_MOBILE_NAV.MY_ACCOUNT.LOGGED_IN.ITEMS.LOG_OUT")
        )}
      </button>
    </div>
  );
}
