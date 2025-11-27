import React, { FunctionComponent, useEffect, useState } from "react";
import styles from "./KeyIndicators.module.scss";
import { Box, Typography, AlertColor } from "@mui/material";
import KeyIndiactor from "../keyindicator/KeyIndicator";
import dynamic from "next/dynamic";
import { KeyIndicatorsConstants } from "../../constants/keyIndicators.constants";
import Image from "next/image";

import { IconDTO } from "../../../../host/src/types/IconSVG.types";

import { useSnackBar } from "../../context/SnackbarContext";

import { MasterLookUpTypesConstant } from "../../constants/masterLookUpType.constants";

import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { SchedulerCustomItemConstants } from "../../constants/schedulerCustomItem.constants";

import contactLens from "../../../../assets/Images/icons/contactLens.svg";
import dotGrey from "../../../../assets/Images/icons/dotGrey.svg";
import dotRed from "../../../../assets/Images/icons/dotRed.svg";
import dotGreen from "../../../../assets/Images/icons/dotGreen.svg";
import crossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";

import completeIcon from "../../../../assets/Images/icons/checkMarkFilled(complete).svg";
import inProgressIcon from "../../../../assets/Images/icons/inProgressLoader.svg";

import cancelledIcon from "../../../../assets/Images/icons/stop(cancelled).svg";
import noShowIcon from "../../../../assets/Images/icons/personCross(noShow).svg";
import personArrivedIcon from "../../../../assets/Images/icons/personIn(arrived).svg";
import specialNeedsIcon from "../../../../assets/Images/icons/star(specialNeeds).svg";
import eyeIcon from "../../../../assets/Images/icons/eye(eyeExam).svg";
import eyeCrossIcon from "../../../../assets/Images/icons/eyeCross(nonEyeExam).svg";
import confirmedIcon from "../../../../assets/Images/icons/tickDoc(confirmed).svg";
import { MasterLookUpResultDTO } from "@/types/doctorSchedulerSevice.types";
import { getAppointmentStatusCategory } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const getExamTypeIcon = (examTypeName: string) => {
  switch (examTypeName) {
    case SchedulerCustomItemConstants.EYE:
      return <Image src={eyeIcon} alt="eye-icon" width={18} height={15} />;
    case SchedulerCustomItemConstants.NON_EYE:
      return (
        <Image src={eyeCrossIcon} alt="eye-cross" width={20} height={16} />
      );
    case SchedulerCustomItemConstants.CONTACT_LENS:
      return (
        <Image src={contactLens} alt="contact-lens" width={24} height={17.86} />
      );
    default:
      return <></>;
  }
};

const getAppointmentStatusIcon = (appointmentStatusName: string) => {
  switch (appointmentStatusName) {
    case KeyIndicatorsConstants.ARRIVED:
      return (
        <Image
          src={personArrivedIcon}
          alt="arrived-icon"
          width={18}
          height={16}
        />
      );
    case KeyIndicatorsConstants.CONFIRMED:
    case "Booked":
      return (
        <Image
          src={confirmedIcon}
          alt="confirmed-icon"
          width={18}
          height={20}
        />
      );
    case KeyIndicatorsConstants.COMPLETED:
      return (
        <Image src={completeIcon} alt="complete-icon" width={20} height={21} />
      );
    case KeyIndicatorsConstants.CANCELED:
      return (
        <Image
          src={cancelledIcon}
          alt="cancelled-icon"
          width={20}
          height={21}
        />
      );
    case KeyIndicatorsConstants.NO_SHOW:
      return (
        <Image src={noShowIcon} alt="no-show-icon" width={20} height={21} />
      );
    case KeyIndicatorsConstants.IN_PROGRESS:
      return (
        <Image
          src={inProgressIcon}
          alt="in-progress-icon"
          width={24}
          height={24}
        />
      );
    default:
      return <></>;
  }
};

export default function KeyIndicators() {
  const [appointmentStatusList, setAppointmentStatusList] = useState<
    MasterLookUpResultDTO[]
  >([]);
  const { showSnackBar } = useSnackBar();
  // Load appointment status list , exam time and tim slots indicators are hardcoded.
  useEffect(() => {
    getAppointmentStatusCategory()
      .then((response) => {
        setAppointmentStatusList(response?.data?.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box className={styles.keyIndicatorsWrapper}>
      <Typography className={styles.keyIndicatorsHeading}>
        {KeyIndicatorsConstants.KEY_INDICATORS}
      </Typography>
      <Box className={styles.flexBoxWrapper}>
        {/* Time slots Indicators */}
        <Box className={styles.timeSlotIndicatorWrapper}>
          <Box className={styles.keyIndicatorContent}>
            <Box>
              <Typography className={styles.keyIndicatorsSubHeading}>
                {KeyIndicatorsConstants.TIME_SLOT}
              </Typography>
            </Box>
            <Box className={styles.indicatorContainer}>
              <Box>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.PAST_TIME}
                  icon={
                    <Image
                      src={dotGrey}
                      alt="dot-grey"
                      width={14}
                      height={14}
                    />
                  }
                />
              </Box>
              <Box>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.RESERVED}
                  icon={
                    <Image src={dotRed} alt="dot-red" width={14} height={14} />
                  }
                />
              </Box>
              <Box>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.AVAILABLE}
                  icon={
                    <Image
                      src={dotGreen}
                      alt="dot-green"
                      width={14}
                      height={14}
                    />
                  }
                />
              </Box>
              <Box>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.NOT_AVAILABLE}
                  icon={
                    <Image
                      src={crossIcon}
                      alt="cross-icon"
                      width={12}
                      height={12}
                      color="#A9AFBB"
                    />
                  }
                />
              </Box>
            </Box>
          </Box>
        </Box>
        {/* Exam type indicators */}
        <Box className={styles.examIndicatorTypeWrapper}>
          <Box className={styles.keyIndicatorContent}>
            <Box>
              <Typography className={styles.keyIndicatorsSubHeading}>
                {KeyIndicatorsConstants.EXAM_TYPE}
              </Typography>
            </Box>
            <Box className={styles.indicatorContainer}>
              <Box key={KeyIndicatorsConstants.EYE_EXAM}>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.EYE_EXAM}
                  icon={getExamTypeIcon(KeyIndicatorsConstants.EYE_EXAM)}
                />
              </Box>
              <Box key={KeyIndicatorsConstants.CONTACT_LENS_EXAM}>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.CONTACT_LENS_EXAM}
                  icon={getExamTypeIcon(
                    KeyIndicatorsConstants.CONTACT_LENS_EXAM
                  )}
                />
              </Box>
              <Box key={KeyIndicatorsConstants.NON_EYE_EXAM}>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.NON_EYE_EXAM}
                  icon={getExamTypeIcon(KeyIndicatorsConstants.NON_EYE_EXAM)}
                />
              </Box>
              <Box>
                <KeyIndiactor
                  label={KeyIndicatorsConstants.SPECAIL_NEEDS}
                  icon={
                    <Image
                      src={specialNeedsIcon}
                      alt="star-icon"
                      width={11}
                      height={16}
                    />
                  }
                />
              </Box>
            </Box>
          </Box>
        </Box>
        {/*Appointment status indicators*/}
        <Box className={styles.statusIndicatorWrapper}>
          <Box className={styles.keyIndicatorContent}>
            <Box>
              <Typography className={styles.keyIndicatorsSubHeading}>
                {KeyIndicatorsConstants.STATUS}
              </Typography>
            </Box>
            <Box className={styles.indicatorContainer}>
              {appointmentStatusList?.map((item: MasterLookUpResultDTO) => (
                <>
                  <Box key={item?.Id}>
                    <KeyIndiactor
                      label={item?.Description}
                      icon={getAppointmentStatusIcon(item?.Description)}
                    />
                  </Box>
                </>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
