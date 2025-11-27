import Box from "@mui/material/Box";
import React from "react";
import style from "./PrescriptionRenewalFooter.module.scss";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import FooterLogo from "@root/assets/Images/icons/footerLogo.svg";
import { ITenantDetails } from "@/types/tenant.types";
import { isStantonOpticalDomain } from "@/utils/tenant.utils";

const PrescriptionRenewalFooter = ({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) => {
  const { t } = useTranslation();
  const isStantonOptical = isStantonOpticalDomain(tenantDetails);

  return (
    <Box className={style.footerContainer}>
      <Box className={style.image}>
        <Image
          alt="Prescription Description"
          src={isStantonOptical ? FooterLogo : tenantDetails.logoURL}
          style={{
            objectFit: "contain",
            ...(isStantonOptical ? {} : { mixBlendMode: "difference" }),
          }}
          width={120}
          height={51}
        />
      </Box>
      <Box className={style.footerCenterText}>
        <span>
          &copy;{" "}
          {t("FOOTER.Copyright")
            .replace("/year/", `${new Date().getFullYear()}`)
            .replace("/brand/", tenantDetails.name)}{" "}
          <Link className={style.aLink} href="/privacy-policy/">
            {t("FOOTER.Privacy Policy")}
          </Link>
        </span>
      </Box>
      <Box></Box>
    </Box>
  );
};

export default PrescriptionRenewalFooter;
