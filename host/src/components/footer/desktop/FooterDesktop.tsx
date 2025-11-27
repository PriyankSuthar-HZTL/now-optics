import { useContext, useEffect, useMemo, useState } from "react";
import styles from "./FooterDesktop.module.scss";
import Link from "next/link";
import SocialMediaFooter from "../social-media/SocialMediaFooter";
import CopyRight from "../copyright/CopyRightFooter";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import { getMenuName, isEnableForTenant } from "@/utils/tenant.utils";
import { useTranslation } from "react-i18next";
import { ITenantMenu } from "@/types/tenant.types";

export default function FooterDesktop({ menuItems }: { menuItems: ITenantMenu }) {
  const footerElements = useMemo(() => {
    let items = [];
    if (menuItems && menuItems.footer) {
      let temp = [...menuItems.footer];

      while (temp.length > 3) {
        items.push(temp.splice(0, 2)); // Extract pairs of 2
      }

      if (temp.length) {
        items.push(temp);
      }
    }

    return items;
  }, [menuItems]);

  const { i18n } = useTranslation();

  const [lang, setLang] = useState(i18n.language);
  const env = useContext(RuntimeVarContext);

  useEffect(() => {
    setLang(i18n.language);
  }, [i18n.language]);

  return (
    <footer className={styles.ft}>
      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnableForTenant() && <div className={styles.ft_container}>
        {footerElements.map((itemGroup, index) => (
          <div className={styles.ft_column} key={`${index}-${itemGroup[0].id}`}>
            {itemGroup.map((item, groupIndex) => (
              <div className={styles.ft_item} key={item.id}>
                {item.url ? (
                  <Link className={styles.ft_item_title} href={item.url}>
                    {getMenuName(item, lang)}
                  </Link>
                ) : (
                  <div className={styles.ft_item_title}>
                    {getMenuName(item, lang)}
                  </div>
                )}
                {item?.subMenu.length > 0 && (
                  <ul className={styles.ft_sitem_container}>
                    {item?.subMenu.map((sitem) => (
                      <div key={sitem?.id}>
                        {sitem.name === "Online Vision Test" &&
                          env?.NEXT_PUBLIC_RX_RENEWAL_ENABLE === "false" ? (
                          <></>
                        ) : (
                          <li key={sitem?.id}>
                            <Link href={sitem!.url}>
                              {getMenuName(sitem, lang)}
                            </Link>
                          </li>
                        )}
                      </div>
                    ))}
                  </ul>
                )}
                {index == footerElements.length - 1 &&
                  groupIndex == itemGroup.length - 1 && <SocialMediaFooter />}
              </div>
            ))}
          </div>
        ))}
      </div>}

      <CopyRight />
    </footer>
  );
}
