import Link from "next/link";
import { useTranslation } from "react-i18next";
import { NAV_ITEMS } from "@/constants/header.constants";
import {
  MOBILE_NAV_ITEMS,
  MODIFY_APPOINTMENT_COOKIE,
} from "@/constants/mobile-menu.constants";
import { SubMenu, SubMenuItem } from "./sub-menu";
import type { Props as MobileMenuProps } from "..";
import sharedStyles from "../index.module.scss";
import { unformatPhoneNumber } from "@/utils/common.utils";
import {
  SO_DEFAULT_STORE_CONTACT_NUMBER,
  USER_TYPE,
} from "@/constants/common.constants";
import { updateLangCode } from "@/store/reducer/languageCodeReducer";
import React, { useEffect } from "react";
import { useAppDispatch } from "@/store/useStore";
import { useRouter } from "next/router";
import { Cookies } from "@/utils/cookie.utils";
import { NavItem } from "@/types/Header.types";
import { Session } from "next-auth";
import { getMenuName, isEnableForTenant } from "@/utils/tenant.utils";
import { ITenantMenu } from "@/types/tenant.types";

export interface Props extends Pick<MobileMenuProps, "onClose"> {
  isUserLoggedIn: boolean;
  session: Session | null;
  menuItems: ITenantMenu;
}

export function Navbar({
  onClose,
  isUserLoggedIn,
  session,
  menuItems,
}: Readonly<Props>): React.JSX.Element {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [language, setLanguage] = React.useState<string>(() => i18n.language);
  const [mobileNavItems, setMobileNavItems] = React.useState<NavItem[]>([]);
  const [lang, setLang] = React.useState(i18n.language);

  React.useEffect(() => {
    setLang(i18n.language);
  }, [i18n.language]);
  const cdc =
    typeof window !== "undefined"
      ? localStorage?.getItem("isCDCUser") === "1"
      : false;
  const [isCDC, setIsCDC] = React.useState<boolean>(cdc);

  useEffect(() => {
    setIsCDC(localStorage?.getItem("isCDCUser") === "1");
  }, [cdc]);

  const onLanguageChange = (newLang: string): void => {
    i18n.changeLanguage(newLang);
    dispatch(updateLangCode(newLang));
    localStorage.setItem("language", newLang);
    setLanguage(newLang);
    onClose();
    // [IR-2064] - Redirect to stanton-access page if user is on stanton-access-spa page and language is english
    if (
      (router.pathname === "/stanton-access-spa" ||
        router.pathname === "/stanton-access-spa/") &&
      newLang === "en"
    ) {
      router.push("/stanton-access/");
    }
  };

  const onModifyAppointmentLinkClick = (): void => {
    if (isUserLoggedIn) {
      router.push("/my-account/my-appointments");
    } else {
      Cookies.create(MODIFY_APPOINTMENT_COOKIE, "true");
      router.push("/my-account");
    }

    onClose();
  };

  useEffect(() => {
    // Note: Added common hardcoded condition for PEG UI. later we will handle from api.
    setMobileNavItems(
      (session?.user?.authData as any)?.userType === USER_TYPE.ASSOCIATE
        ? MOBILE_NAV_ITEMS(menuItems)
          ?.filter(
            (navItem) =>
              navItem || getMenuName(navItem, lang) === "Eye Health"
          )
          ?.map((item) => {
            if (getMenuName(item, lang) === "Eye Health") {
              return {
                ...item,
                subMenu: [
                  ...(item.subMenu as NavItem[]).filter(
                    (item) => getMenuName(item, lang) !== "Book Eye Exam"
                  ),
                  {
                    id: 4,
                    name: "Eye Exam",
                    subMenu: [],
                    type: NAV_ITEMS.NAV_TYPES.TEXT,
                    url: ""
                  },
                ],
              };
            }
            return item;
          })
        : MOBILE_NAV_ITEMS(menuItems)?.filter((navItem) => navItem)
    );
  }, [session, menuItems]);

  return (
    <>
      {mobileNavItems.map((item) => {
        if (!item.type && (item.subMenu as NavItem[]).length) {
          const subMenuItems: SubMenuItem[] = (item.subMenu as NavItem[])
            .map((el) => ({
              url: el.url,
              name: getMenuName(el, lang),
              id: el.id,
            }));

          return (
            <SubMenu
              key={item.id}
              {...{ onClose }}
              label={getMenuName(item, lang)}
              items={subMenuItems}
            />
          );
        } else if (!item?.type && !(item.subMenu as NavItem[]).length) {
          return (
            <Link
              key={item.id}
              href={item.url}
              className={`${sharedStyles.link} ${sharedStyles.uppercase}`}
              onClick={(event) => {
                if (item.id == 9) {
                  event.preventDefault();
                  onModifyAppointmentLinkClick();
                } else {
                  onClose();
                }
              }}
            >
              {getMenuName(item, lang)}
            </Link>
          );
        } else {
          return <></>;
        }

      })}

      {(session?.user?.authData as any)?.userType === USER_TYPE.ASSOCIATE &&
        !isCDC && (
          <Link
            className={`${sharedStyles.link} ${sharedStyles.uppercase}`}
            href="/self-checkin"
            onClick={onClose}
          >
            {t("NEW_MOBILE_NAV.ITEMS.SELF_CHECKIN")}
          </Link>
        )}
      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnableForTenant() && (
        <>
          <Link
            className={`${sharedStyles.link} ${sharedStyles.uppercase}`}
            href={`tel:${unformatPhoneNumber(SO_DEFAULT_STORE_CONTACT_NUMBER)}`}
            onClick={onClose}
          >
            {t("NEW_MOBILE_NAV.ITEMS.HELP")}
          </Link>

          <Link
            className={`${sharedStyles.link} ${sharedStyles.uppercase}`}
            href="#"
            onClick={(event) => {
              event.preventDefault();
              onLanguageChange(language === "en" ? "de" : "en");
            }}
          >
            {t("NEW_MOBILE_NAV.ITEMS.LANG")}
          </Link>
        </>
      )}
    </>
  );
}
