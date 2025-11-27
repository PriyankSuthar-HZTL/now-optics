import { useTranslation } from "react-i18next";
import styles from "./index.module.scss";
import { LoggedOut } from "./logged-out";
import type { Props as MobileMenuProps } from "..";
import { USER_TYPE } from "@/constants/common.constants";
import { LoggedIn } from "./logged-in";
import { isEnableForTenant } from "@/utils/tenant.utils";
import { ITenantMenu } from "@/types/tenant.types";

export interface Props
  extends Pick<MobileMenuProps, "session" | "onClose" | "clearStore"> {
  menuItems: ITenantMenu;
}

export function SessionSection({
  session,
  menuItems,
  ...rest
}: Readonly<Props>): React.JSX.Element {
  const { t } = useTranslation();

  const isLoggedIn: boolean = session !== null;
  const user: any = isLoggedIn && session?.user.authData;
  const isPatient: boolean = user?.userType === USER_TYPE.PATIENT;

  const userFullName = isPatient
    ? `${user.FirstName} ${user.LastName}`
    : session?.user.name;

  return (
    // Note: Added common hardcoded condition for PEG UI. later we will handle from api.
    <section
      className={`${styles.account} ${isEnableForTenant() || user?.userType === USER_TYPE.ASSOCIATE
          ? ""
          : styles.account__tenant
        }`}
    >
      <p className={styles.account__title}>
        {t("NEW_MOBILE_NAV.MY_ACCOUNT.TITLE")}
        {isLoggedIn ? (
          <span className={styles.account__user}>
            {" "}
            - {t("NEW_MOBILE_NAV.MY_ACCOUNT.WELCOME")}{" "}
            {isLoggedIn ? userFullName : ""}
          </span>
        ) : (
          <></>
        )}
      </p>

      {!isLoggedIn ? <LoggedOut onClose={rest.onClose} /> : <></>}
      {isLoggedIn ? <LoggedIn menuItems={menuItems} {...rest} isPatient={isPatient} /> : <></>}
    </section>
  );
}
