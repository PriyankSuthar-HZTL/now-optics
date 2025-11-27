import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";
import { Tooltip } from "@mui/material";
import { formatDate } from "@root/host/src/utils/common.utils";
import { MyAccountStantonAccessStatus } from "@/types/MyAccount.types";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import { getMyAccountProfileData } from "@/service/myAccountProfile.service";
import styles from "./MyAccountMenu.module.scss";

const STANTON_ACCESS_LOGO_URL = ImageUrlConstants.STANTON_ACCESS.ABOUT.LOGO;

export function StantonAccessStatus(): React.JSX.Element {
  const patientId = useMyAccount().patientId;
  const [access, setAccess] =
    React.useState<MyAccountStantonAccessStatus | null>(null);
  const [isRemoteImageLoaded, setIsRemoteImageLoaded] =
    React.useState<boolean>(false);

  React.useEffect(() => {
    if (patientId === "") return;

    const getStantonAccessInformation = async () => {
      const userProfile = (await getMyAccountProfileData(patientId)).data
        .Result;

      setAccess({
        isStantonAccess: userProfile.IsStantonAccess,
        stantonAccessExpirationDate: userProfile.StantonAccessExpirationDate,
        imageUrl: userProfile.ImageUrl,
      });
    };

    getStantonAccessInformation();

    return () => setAccess(null);
  }, [patientId]);

  if (!access?.isStantonAccess) return <></>;

  const onImageError = () => {
    setIsRemoteImageLoaded(true);
  };

  // === Render

  // today's date as fallback
  const expirationDate = formatDate(
    `${access.stantonAccessExpirationDate}T00:00` || new Date().toISOString(),
  );

  return (
    <Tooltip title={`Membership valid Thru ${expirationDate}`}>
      <Link className={styles.stanton_access_status} href="/stanton-access">
        <Image
          className={styles.stanton_acess_status__img}
          width={150}
          height={15}
          alt="Stanton Access"
          src={!isRemoteImageLoaded ? access.imageUrl : STANTON_ACCESS_LOGO_URL}
          onError={onImageError}
        />
      </Link>
    </Tooltip>
  );
}
