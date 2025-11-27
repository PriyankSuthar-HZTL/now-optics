import React, { FunctionComponent, useEffect } from "react";
import { AlertColor, Avatar, Box, Tooltip } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import style from "./UserCard.module.scss";
import Image from "next/image";
import iconEyeGlass from "../../../../../assets/Images/icons/iconEyeglass.svg";
import eyeGlass from "../../../../../assets/Images/icons/eyeGlass.svg";
import contactLens from "../../../../../assets/Images/icons/contactLens.svg";
import nameIcon from "../../../../../assets/Images/icons/ph_user-light.svg";
import idIcon from "../../../../../assets/Images/icons/tabler_id.svg";
import genderIcon from "../../../../../assets/Images/icons/mdi_gender-male-female.svg";
import dobIcon from "../../../../../assets/Images/icons/cil_calendar.svg";
import emailIcon from "../../../../../assets/Images/icons/ic_outline-email.svg";
import phoneIcon from "../../../../../assets/Images/icons/material-symbols_phone-android-outline.svg";
import languageIcon from "../../../../../assets/Images/icons/material-symbols_language.svg";
import addressIcon from "../../../../../assets/Images/icons/material-symbols_location-on-outline.svg";
import dynamic from "next/dynamic";
import RelationshipCard from "../relationshipCard/RelationshipCard";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import AlertModal from "./UserCardModal/AlertModal";
import { UserCardProps } from "@/types/Patient.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  patientCommActivateAccount,
  unlockPatientAccount,
} from "@/service/overview.service";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  ZIP_CODE_MASK_REGEX_REPLACE_VALUE,
  ZIP_CODE_MASK_REGEX_SEARCH_VALUE,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { isMaskedDOB } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

export default function UserCard(props: UserCardProps) {
  const { patientOverviewData } = props;
  const { showSnackBar } = useSnackBar();
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [confirmationModalOpen, setConfirmationModalOpen] =
    React.useState<boolean>(false);

  const [canViewRelationShip, canViewAlert, canUnlockPatient] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: [
          ...Permission.PATIENT_RELATIONSHIP_OVERVIEW,
          ...Permission.PATIENT_GET_ALERT,
          ...Permission.PATIENT_OVERVIEW_MYACCOUNT_UNLOCK,
        ],
      })
  ) as boolean[];

  const [modalOpen, setModalOpen] = React.useState(false);
  const [profilePicture, setProfilePicture] = React.useState<string | null>(
    null
  );

  const handleOpen = () => setModalOpen(true);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  useEffect(() => {
    const octetStream = patientOverviewData?.ProfilePicture?.FileContents;
    const src = "data:image/jpeg;base64," + octetStream;
    setProfilePicture(src);
  }, [patientOverviewData?.ProfilePicture]);

  const setActivatePatientCommAccount = async (
    patientId: string,
    storeId: number
  ) => {
    await patientCommActivateAccount(patientId, storeId)
      .then((res) => {
        showSnackBar(
          res.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleActivateSectionLinkClick = async () => {
    setActivatePatientCommAccount(
      patientOverviewData?.PatientId.toString() as string,
      Number(storeId)
    );
  };

  const handleUnlockPatient = () => {
    canUnlockPatient && setConfirmationModalOpen(true);
  };

  const unlockPatientFromOverview = async () => {
    await unlockPatientAccount(
      patientOverviewData?.PatientId.toString() as string
    )
      .then((res) => {
        setConfirmationModalOpen(false);
        showSnackBar(
          res.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.setIsOverviewApiCall(!props.isOverviewApiCall);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div className={style.userCardContainer}>
      {patientOverviewData?.AlertsFlag && (
        <div className={style.alertWrappper}>
          {canViewAlert && (
            <div className={style.circleWrapper} onClick={handleOpen}>
              <div className={style.flagWrapper}>
                <IconSVG
                  width="15"
                  height="18"
                  viewBox="0 0 15 18"
                  fill="#ffffff"
                  name="flag_icon"
                />
              </div>
            </div>
          )}
          {modalOpen && (
            <AlertModal
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
              patientOverviewData={patientOverviewData}
              patientId={patientOverviewData.PatientId.toString()}
            />
          )}
        </div>
      )}
      <div className={style.circle}>
        <Avatar
          className={style.avatarDiv}
          alt={patientOverviewData?.ProfilePicture?.FileDownloadName}
          src={profilePicture ? profilePicture : ""}
          id="avatar"
        ></Avatar>
      </div>
      <Card sx={{ minWidth: 275 }} className={style.cardContent}>
        <CardContent>
          <div className={style.nameWrapper}>
            <span className={style.nameHeading}>
              {patientOverviewData?.FirstName +
                " " +
                patientOverviewData?.LastName}
            </span>
            <span className={style.dateHeading}>
              Patient Since{" "}
              {dayjs(patientOverviewData?.PatientSince.toString()).format(
                DATE_FORMAT
              )}
            </span>
          </div>
          <div className={style.boxWrapper}>
            <Box component="div" className={style.primaryAccountBox}>
              <span className={style.primaryAccountContent}>
                {patientOverviewData?.IsPrimaryAccount
                  ? "Primary Account"
                  : "Secondary Account"}
              </span>
            </Box>
            {patientOverviewData?.PatientType && (
              <Box component="div" className={style.patientTypeBox}>
                <span className={style.primaryAccountContent}>
                  Patient Type
                </span>
                {patientOverviewData?.PatientType ===
                "Eyeglass & Contact Len" ? (
                  <Tooltip title={patientOverviewData?.PatientType}>
                    <Image
                      src={iconEyeGlass}
                      alt="eye-glass-contact-lens"
                      width={58}
                      height={18}
                      className={style.eyeGlassImage}
                    />
                  </Tooltip>
                ) : patientOverviewData?.PatientType === "Eyeglass" ? (
                  <Tooltip title={patientOverviewData?.PatientType}>
                    <Image
                      src={eyeGlass}
                      alt="eye-glass"
                      width={58}
                      height={18}
                      className={style.eyeGlassImage}
                    />
                  </Tooltip>
                ) : patientOverviewData?.PatientType === "Contact Lens" ? (
                  <Tooltip title={patientOverviewData?.PatientType}>
                    <Image
                      src={contactLens}
                      alt="contact-lens"
                      width={58}
                      height={18}
                      className={style.eyeGlassImage}
                    />
                  </Tooltip>
                ) : null}
              </Box>
            )}
          </div>
          {patientOverviewData?.IsStantonAccess &&
            patientOverviewData.StantonAccessExpirationDate &&
            dayjs(patientOverviewData.StantonAccessExpirationDate).isAfter(
              dayjs()
            ) && (
              <Tooltip
                title={`Membership Valid Thru ${dayjs(
                  patientOverviewData.StantonAccessExpirationDate.toString()
                ).format(DATE_FORMAT)}`}
              >
                <div className={style.stantonAccessContainer}>
                  {patientOverviewData?.ImageUrl && (
                    <Image
                      src={patientOverviewData?.ImageUrl}
                      alt="stanton-access"
                      width={30}
                      height={30}
                      className={style.stantonAccessImage}
                      style={{ width: "auto", maxWidth: "100%", maxHeight: "25px" }}
                    />
                  )}
                </div>
              </Tooltip>
            )}
          <div className={style.contentWrapper}>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={nameIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                First Name
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.FirstName}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={nameIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Last Name
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.LastName}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={idIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Patient ID
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.PatientId}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={genderIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Gender
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.Gender
                  ? patientOverviewData?.Gender === "M"
                    ? "Male"
                    : "Female"
                  : "-"}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={dobIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                DOB
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {isMaskedDOB(patientOverviewData?.Dob.toString() || "")
                  ? "**/**/****"
                  : dayjs(patientOverviewData?.Dob.toString()).format(
                      DATE_FORMAT
                    )}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={emailIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Email
              </label>
              <span className={`${style.textWrapper} ${style.emailText}`}>
                {patientOverviewData?.Email}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={phoneIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Phone
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {`${
                  patientOverviewData?.PrimaryPhoneNo?.IsdCode
                } (${patientOverviewData?.PrimaryPhoneNo?.PhoneNumber.slice(
                  0,
                  3
                )}) ${patientOverviewData?.PrimaryPhoneNo?.PhoneNumber.slice(
                  3,
                  6
                )}-${patientOverviewData?.PrimaryPhoneNo?.PhoneNumber.slice(
                  6
                )}`}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={languageIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Preferred Language
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.PreferredLanguage
                  ? patientOverviewData?.PreferredLanguage
                  : "-"}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={addressIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Zip Code
              </label>
              <span className={`${style.textWrapper} ${style.firstNameText}`}>
                {patientOverviewData?.ZipCode?.replace(
                  ZIP_CODE_MASK_REGEX_SEARCH_VALUE,
                  ZIP_CODE_MASK_REGEX_REPLACE_VALUE
                )}
              </span>
            </div>
            <div className={style.firstNameWrapper}>
              <Image
                className={style.imageWrapper}
                src={addressIcon}
                alt="eye-glass"
                width={20}
                height={20}
              />
              <label
                className={`${style.labelWrapper} ${style.firstNameLabel}`}
              >
                Address
              </label>
              {patientOverviewData?.ShippingAddress ? (
                <div className={`${style.textWrapper} ${style.addressWrapper}`}>
                  <span className={style.firstNameText}>
                    {patientOverviewData?.ShippingAddress?.AddressLine1}
                  </span>
                  {patientOverviewData?.ShippingAddress?.AddressLine2 && (
                    <span className={style.firstNameText}>
                      {patientOverviewData?.ShippingAddress?.AddressLine2}
                    </span>
                  )}
                  <span className={style.firstNameText}>
                    {`${patientOverviewData?.ShippingAddress?.City}, ${patientOverviewData?.ShippingAddress?.State} ${patientOverviewData?.ShippingAddress?.ZipCode}`}
                  </span>
                </div>
              ) : (
                <span className={`${style.textWrapper} ${style.firstNameText}`}>
                  -
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      <Card
        className={`roundedCardWithBorder ${style.myAccountContentContainer}`}
      >
        <h4 className={style.headingContent}>My Account</h4>
        <div>
          <div className={style.createdContainer}>
            <span className={style.textStyle}>Created</span>
            {patientOverviewData?.IsProfileLocked ? (
              <div
                className={canUnlockPatient ? style.lockIconImage : ""}
                onClick={handleUnlockPatient}
              >
                <IconSVG
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#7B7E7B"
                  name="lock_icon"
                />
              </div>
            ) : (
              <span className={style.textStyle}>
                {patientOverviewData?.IsAccountCreated ? "Yes" : "No"}
              </span>
            )}
          </div>
          <div className={style.activateLinkStyle}>
            <span
              className={style.activateLinkTextStyle}
              onClick={handleActivateSectionLinkClick}
            >
              {patientOverviewData?.IsAccountCreated
                ? "Send link to MyAccount"
                : "Send link to Activate Account"}
            </span>
          </div>
        </div>
      </Card>
      {canViewRelationShip && (
        <RelationshipCard patientOverviewData={patientOverviewData} />
      )}
      {confirmationModalOpen && (
        <ConfirmationModal
          content={"Do you want to unlock the patient?"}
          open={confirmationModalOpen}
          handleClose={() => {
            setConfirmationModalOpen(false);
          }}
          performAction={unlockPatientFromOverview}
          Id={patientOverviewData?.PatientId as number}
          btnOneText={"NO"}
          btnTwoText={"YES"}
        />
      )}
    </div>
  );
}
