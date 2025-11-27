import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { LoyaltyClubDTO } from "@/types/overview.types";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { getLayaltyClubDeatils } from "@/service/overview.service";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AlertColor,
  Box,
  Button,
} from "@mui/material";

import ContactsClub from "./contactsClub/ContactsClub";
import EyewearProtectionPlan from "./eyewearProtectionPlan/EyewearProtectionPlan";
import FrameClub from "./frameClub/FrameClub";
import ReferAFriend from "./referAFriend/ReferAFriend";
import AddLoyaltyClubModal from "./addLoyaltyClubModal/AddLoyaltyClubModal";
import style from "./ActiveLoyaltyClubMembership.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { getPatientOverviewEyeWearProtectionPlan } from "@/service/myAccountProfile.service";
import axios from "axios";
import { EyeWearProtectionPlanHistoryDTO } from "@/types/MyAccount.types";
import { PatientOverviewDTO } from "@/types/Patient.types";
import Image from "next/image";
import AttentionIcon from "../../../../../assets/Images/icons/error.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ActiveLoyaltyClubMembership = (props: {
  patientId: string;
  patientOverviewData: PatientOverviewDTO;
}) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [loyaltyClubDetails, setLoyaltyClubDetails] =
    useState<LoyaltyClubDTO>();
  const [showAddLoyaltyClubModal, setShowAddLoyaltyClubModal] =
    useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [EyewearProtectionPlanDetails, setEyewearProtectionPlanDetails] =
    useState<EyeWearProtectionPlanHistoryDTO[]>([]);

  const { showSnackBar } = useSnackBar();
  const [canViewLoyaltyClub, canAddLoyaltyClubToCart] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.PATIENT_LOYALTY_CLUB,
      })
  ) as boolean[];

  const ENABLE_REORDER = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

  const getLoyaltyClub = async () => {
    axios
      .all([
        getLayaltyClubDeatils(props?.patientId),
        getPatientOverviewEyeWearProtectionPlan(props?.patientId),
      ])
      .then((res) => {
        const [loyaltyClubDetails, eyeWearProtectionPlanDetails] = res;
        setLoyaltyClubDetails(loyaltyClubDetails?.data?.Result);
        setEyewearProtectionPlanDetails(
          eyeWearProtectionPlanDetails.data?.Result?.Results
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    props?.patientId && getLoyaltyClub();
  }, [props?.patientId]);

  return (
    <div className={style.activeLoyaltyClubMembershipContainer}>
      <div className={`roundedCardWithBorder ${style.container}`}>
        <div className={style.headingWrapper}>
          <span className={style.headingText}>
            Active Loyalty Club Membership
          </span>
          <Box>
            {!isCDC && canViewLoyaltyClub && (
              <Button
                className={style.addLoyaltyButton}
                onClick={() => setShowAddLoyaltyClubModal(true)}
              >
                Add Loyalty Club
              </Button>
            )}
          </Box>
        </div>
        <Accordion
          classes={{ root: style.accordianRoot }}
          className={style.loyaltyClubAccordian}
          defaultExpanded
        >
          <AccordionSummary
            expandIcon={
              <IconSVG
                width="11"
                height="12"
                viewBox="0 0 15 12"
                fill="#4d4d4d"
                name="arrow_down"
              />
            }
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <h2 className={style.accordianText}>Frame Club</h2>
          </AccordionSummary>
          <AccordionDetails classes={{ root: style.accordianDetails }}>
            <FrameClub
              frameClubDetails={loyaltyClubDetails?.FrameClubDetails}
              patientId={props?.patientId}
              loadingLoyaltyClub={loading}
              getLoyaltyClub={getLoyaltyClub}
            />
          </AccordionDetails>
        </Accordion>
        <Accordion
          classes={{ root: style.accordianRoot }}
          className={style.loyaltyClubAccordian}
          defaultExpanded
        >
          <AccordionSummary
            expandIcon={
              <IconSVG
                width="11"
                height="12"
                viewBox="0 0 15 12"
                fill="#4d4d4d"
                name="arrow_down"
              />
            }
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <h2 className={style.accordianText}>Contacts Club</h2>
          </AccordionSummary>
          <AccordionDetails classes={{ root: style.accordianDetails }}>
            <ContactsClub
              contactsClubDetails={loyaltyClubDetails?.ContactsClubDetails}
              patientId={props?.patientId}
              loadingLoyaltyClub={loading}
            />
          </AccordionDetails>
        </Accordion>
        <Accordion
          classes={{ root: style.accordianRoot }}
          className={style.loyaltyClubAccordian}
          defaultExpanded
        >
          <AccordionSummary
            expandIcon={
              <IconSVG
                width="11"
                height="12"
                viewBox="0 0 15 12"
                fill="#4d4d4d"
                name="arrow_down"
              />
            }
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <h2 className={style.accordianText}>Refer a Friend</h2>
          </AccordionSummary>
          <AccordionDetails classes={{ root: style.accordianDetails }}>
            <ReferAFriend
              referAFriendDetails={loyaltyClubDetails?.ReferAFriendDetails}
              loadingLoyaltyClub={loading}
            />
          </AccordionDetails>
        </Accordion>
        <Accordion
          classes={{ root: style.accordianRoot }}
          className={style.loyaltyClubAccordian}
          defaultExpanded
        >
          <AccordionSummary
            expandIcon={
              <IconSVG
                width="11"
                height="12"
                viewBox="0 0 15 12"
                fill="#4d4d4d"
                name="arrow_down"
              />
            }
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <h2 className={style.accordianText}>Eyewear Protection Plan</h2>
          </AccordionSummary>
          <AccordionDetails classes={{ root: style.accordianDetails }}>
            <EyewearProtectionPlan
              eyeWearProtectionPlanDetails={EyewearProtectionPlanDetails}
              loadingLoyaltyClub={loading}
              patientId={props?.patientId}
            />
          </AccordionDetails>
        </Accordion>
        {showAddLoyaltyClubModal && (
          <PrimaryModal
            modalOpen={showAddLoyaltyClubModal}
            modalInner={
              <AddLoyaltyClubModal
                isVisible={showAddLoyaltyClubModal}
                toggle={() => setShowAddLoyaltyClubModal(false)}
                patientId={props?.patientId}
                canAddLoyaltyClub={canAddLoyaltyClubToCart}
                setModalOpen={setShowAddLoyaltyClubModal}
              />
            }
            cstmStyle="addLoyaltyClubModal"
          />
        )}
      </div>
      {ENABLE_REORDER === "true" &&
        props.patientOverviewData?.ShowEasyReorderAndSaveSection && (
          <div className={`roundedCardWithBorder ${style.container}`}>
            <div className={style.reorderAndSaveSection}>
              <h2 className={style.accordianText}> Reorder &amp; Save</h2>
              <div className={style.contentWrapper}>
                <span className={style.activeText}>Active</span>
                {props.patientOverviewData?.ShowEasyReorderAttentionIcon && (
                  <Image
                    src={AttentionIcon}
                    alt="Attention"
                    height={20}
                    width={20}
                  />
                )}
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
export default ActiveLoyaltyClubMembership;
