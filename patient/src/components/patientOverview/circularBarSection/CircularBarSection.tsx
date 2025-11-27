import { Box, Tooltip } from "@mui/material";
import style from "./CircularBarSection.module.scss";
import { CircularProgressBar } from "@/components/common/circularProgressBar/CircularProgressBar";
import { CircularBarOverviewProps } from "@/types/Patient.types";
import { FunctionComponent, useState } from "react";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import PatientCreditGridModal from "./patientCreditGridModal/PatientCreditGridModal";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CircularBarSection = (props: CircularBarOverviewProps) => {
  const [canAddPatientCredit, canGetPatientCredit] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PATIENT_CREDIT,
    })
  ) as boolean[];
  const { patientOverviewData, setIsOverviewApiCall, isOverviewApiCall } =
    props;
  const [creditModalOpen, setCreditModalOpen] = useState<boolean>(false);

  const handleCreditClick = () => {
    setCreditModalOpen(true);
  };

  return (
    <div className={style.sectionContainer}>
      <div className={style.textWrapper}>
        <div className={style.firstTitleContainer}>
          <span className={style.numberContent}>
            $
            {patientOverviewData?.BalanceDue === 0
              ? patientOverviewData?.BalanceDue
              : patientOverviewData?.BalanceDue?.toFixed(2)}
          </span>
          <span className={style.textContent}>Balance Due</span>
        </div>
        <div className={style.secondTitleContainer}>
          <span className={style.numberContent}>
            $
            {patientOverviewData?.AverageOrder === 0
              ? patientOverviewData?.AverageOrder
              : patientOverviewData?.AverageOrder?.toFixed(2)}
          </span>
          <span className={style.textContent}>Average Order</span>
        </div>
        <div className={style.firstTitleContainer}>
          <span className={style.numberContent}>
            {patientOverviewData?.AverageVisitFrequency
              ? patientOverviewData?.AverageVisitFrequency
              : 0}
          </span>
          <span className={style.textContent}>Average Visit Frequency</span>
        </div>
      </div>
      <div className={style.circularSectionWrapper}>
        <div className={style.firstCircleWrapper}>
          <Box>
            <CircularProgressBar
              label={`${patientOverviewData?.ProfileCompletionPercentage}%`}
              title="Profile Completion"
              value={
                patientOverviewData
                  ? patientOverviewData?.ProfileCompletionPercentage
                  : 0
              }
              size={180}
              thickness={1}
              variant="determinate"
              className={`${style.circlecolor} ${style.profileCompletion}`}
              tooltip={patientOverviewData?.ProfileToolTip}
            />
          </Box>
        </div>
        <div className={style.secondCircleWrapper}>
          <div className={style.circle}>
            <span className={style.circleNumberContent}>
              $
              {patientOverviewData?.LifetimeValue
                ? patientOverviewData?.LifetimeValue
                : 0}
            </span>
            <span className={style.circleTextContent}>Lifetime</span>
            <span className={style.circleTextContent}>Value</span>
          </div>
        </div>
        <div className={style.thirdCircleWrapper}>
          <div className={style.circle}>
            {patientOverviewData &&
              patientOverviewData?.TotalExamCredit > 0 &&
              canGetPatientCredit && (
                <div
                  className={style.examCreditIconWrapper}
                  onClick={handleCreditClick}
                >
                  <IconSVG
                    width="25"
                    height="20"
                    viewBox="0 0 25 20"
                    fill="#A9AFBB"
                    name="exam_credit_icon"
                  />
                </div>
              )}
            <span
              className={style.circleNumberContent}
              style={
                patientOverviewData?.TotalPatientCredit &&
                patientOverviewData?.TotalPatientCredit?.toString()?.length > 10
                  ? { fontSize: "16px" }
                  : {}
              }
            >
              ${patientOverviewData?.TotalPatientCredit || 0}
            </span>
            {canGetPatientCredit && (
              <span
                className={`${style.circleTextContent} ${style.linkText}`}
                onClick={handleCreditClick}
              >
                Credit
              </span>
            )}
          </div>
        </div>
        <div className={style.fourthCircleWrapper}>
          <div className={style.circle}>
            <span className={style.circleLastContent}>Last</span>
            <span className={style.circlePromoContent}>Promo Used</span>
            <Tooltip
              title={patientOverviewData?.LastPromoUsed}
              classes={{ tooltip: style.promoTootltip }}
            >
              <span className={style.circlePromoCodeValue}>
                {patientOverviewData?.LastPromoUsed}
              </span>
            </Tooltip>
          </div>
        </div>
      </div>
      {creditModalOpen && (
        <PrimaryModal
          modalOpen={creditModalOpen}
          setModalOpen={setCreditModalOpen}
          modalInner={
            <PatientCreditGridModal
              setCreditModalOpen={setCreditModalOpen}
              patientOverviewData={patientOverviewData}
              setIsOverviewApiCall={setIsOverviewApiCall}
              isOverviewApiCall={isOverviewApiCall}
              canAddCredit={canAddPatientCredit}
            />
          }
          cstmStyle={"patientCreditOverviewModal"}
        />
      )}
    </div>
  );
};
export default CircularBarSection;
