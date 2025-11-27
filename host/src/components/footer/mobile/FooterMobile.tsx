import styles from "./FooterMobile.module.scss";
import Link from "next/link";
import { useContext, useEffect, useMemo, useState } from "react";
import IconSVG from "@/components/iconsvg/IconSVG";
import SocialMediaFooter from "../social-media/SocialMediaFooter";
import CopyRight from "../copyright/CopyRightFooter";
import { FooterSubmenuItem } from "@/types/Footer.types";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import { getMenuName, isEnableForTenant } from "@/utils/tenant.utils";
import { useTranslation } from "react-i18next";
import { ITenantMenu } from "@/types/tenant.types";
import { NavItem } from "@/types/Header.types";

export default function FooterMobile({ menuItems }: { menuItems: ITenantMenu }) {
  const bestOfferMenuId = 7;
  const env = useContext(RuntimeVarContext);
  const { i18n } = useTranslation();
  const [accordionState, setAccordionState] = useState<NavItem[]>([]);
  const [lang, setLang] = useState(i18n.language);

  useEffect(() => {
    if (!menuItems) return;

    const items = menuItems.mobileFooterOrder.map((id: number) =>
      menuItems.footer.find((item: NavItem) => item.id == id)
    );

    const initialItemsState = items.map((item) => ({
      ...item,
      activated: false,
    }));

    setAccordionState(initialItemsState as NavItem[]);
  }, [menuItems]);



  useEffect(() => {
    setLang(i18n.language);
  }, [i18n.language]);

  const triggerAccordion = (id: number) => {
    const statecpy = [...accordionState];
    const itemIndex = statecpy.findIndex((item) => item.id == id);
    if (itemIndex === -1) {
      return;
    }
    statecpy[itemIndex] = {
      ...statecpy[itemIndex],
      activated: !statecpy[itemIndex].activated,
    };
    setAccordionState(statecpy);
  };

  const getCorrectSubmenuOrder = (
    sm: FooterSubmenuItem[],
    id: number
  ): FooterSubmenuItem[] => {
    const submenu = id === bestOfferMenuId ? sm.slice(1, sm.length) : sm;
    const mid = Math.ceil(submenu.length / 2);
    const left = submenu.slice(0, mid);
    const right = submenu.slice(mid);
    const result: FooterSubmenuItem[] = [];

    for (let i = 0; i < left.length; i++) {
      result.push(left[i]);
      if (i < right.length) {
        result.push(right[i]);
      }
    }

    if (id === bestOfferMenuId) {
      return [sm[0], ...result];
    }

    return result;
  };

  const addBreakPoints = (text: string) => {
    let new_text = text;

    if (text.includes("&")) {
      new_text = text.replace("&", "</br>&");
    }

    if (text.includes("w/")) {
      new_text = text.replace("w/", "</br>w/");
    }

    return new_text;
  };

  return (
    <footer className={styles.ftmb}>
      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnableForTenant() ? (
        <div className={styles.ftmb_container}>
          {accordionState.map((item) => (
            <div
              className={styles.ftmb_item}
              key={item.id}
              style={item.url ? { marginBottom: "25px" } : {}}
            >
              {item.url ? (
                <Link className={styles.ftmb_item_title} href={item.url}>
                  {getMenuName(item, lang)}
                </Link>
              ) : (
                <div
                  className={`${styles.ftmb_item_title} ${item.activated ? styles.ftmb_item_title_open : ""
                    }`}
                  onClick={() => triggerAccordion(item.id)}
                >
                  {getMenuName(item, lang)}
                  {"  "}
                  <IconSVG
                    width="7"
                    height="11"
                    viewBox="0 0 10 10"
                    fill="none"
                    name="arrow_right"
                    stroke="#707070"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </div>
              )}
              {item.subMenu.length !== 0 && (
                <div
                  className={`${item.id == bestOfferMenuId
                    ? styles.ftmb_sitem_container_bo
                    : styles.ftmb_sitem_container
                    } ${item.activated ? styles.ftmb_sitem_container_open : ""}`}
                >
                  {getCorrectSubmenuOrder(item.subMenu as FooterSubmenuItem[], item.id).map((sitem: any) =>
                    sitem &&
                      sitem.name === "Online Vision Test" &&
                      env?.NEXT_PUBLIC_RX_RENEWAL_ENABLE === "false" ? (
                      <></>
                    ) : sitem ? (
                      <Link
                        href={sitem.url}
                        key={sitem.id}
                        dangerouslySetInnerHTML={{
                          __html:
                            item.id == bestOfferMenuId
                              ? addBreakPoints(getMenuName(sitem, lang))
                              : getMenuName(sitem, lang),
                        }}
                      />
                    ) : (
                      <></>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
          <SocialMediaFooter iconSize={25} />
          <div className={styles.ftmb_divisor} />
          <CopyRight />
        </div>
      ) : (
        <CopyRight />
      )}
    </footer>
  );
}
