import styles from "./CopyRightFooter.module.scss";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import { useContext } from "react";
import { getTenantDetails, isEnableForTenant } from "@root/host/src/utils/tenant.utils";

export default function CopyRight() {
  const { t } = useTranslation();
  const env = useContext(RuntimeVarContext);

  return (
    <div className={`${styles.ft_copyright} ${isEnableForTenant() ? "" : styles.tenant_copyright}`}>
      &copy;{" "}
      {t("FOOTER.Copyright")
        .replace("/year/", `${new Date().getFullYear()}`)
        .replace("/brand/", getTenantDetails().name)}{" "}
      <Link href="/privacy-policy/">{t("FOOTER.Privacy Policy")}</Link>.
      {env?.NEXT_PUBLIC_RECAPTCHA_ENABLE === "true" && (
        <>
          This site is protected by reCAPTCHA and the{" "}
          <Link href="https://policies.google.com/privacy" target="_blank">
            Google Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="https://policies.google.com/terms" target="_blank">
            Terms of Service
          </Link>{" "}
          apply.
        </>
      )}
    </div>
  );
}
