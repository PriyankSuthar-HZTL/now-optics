import { Box, Divider, Typography } from "@mui/material";
import React, { FunctionComponent } from "react";
import { SchedulerDoctorsInfoProps } from "../../types/appointments.types";
import { SchedulerDoctorsConstants } from "../../constants/schedulerDoctorsInfo.constants";
import dynamic from "next/dynamic";
import styles from "./SchedulerDoctorsInfo.module.scss";
import onSiteDoctorIcon from "../../../../assets/Images/icons/doctor(on-site).svg";
import remoteDoctorIcon from "../../../../assets/Images/icons/remoteDoctor.svg";
import Image from "next/image";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SchedulerDoctorsInfo = (props: SchedulerDoctorsInfoProps) => {
  const { onSiteDoctorName, remoteDoctorName } = props;

  return (
    <Box className={styles.schedulerDoctorsInfoWrapper}>
      <Typography className={styles.heading}>
        {SchedulerDoctorsConstants.heading}
      </Typography>
      <Box className={styles.doctorInfoContainer}>
        <Box component="div" className={styles.doctorInfo}>
          <Image
            src={onSiteDoctorIcon}
            alt="on-site-doc-icon"
            width={20}
            height={20}
          />

          <Typography className={styles.label}>
            {SchedulerDoctorsConstants.onSite.label}
          </Typography>
        </Box>
        <Typography>
          {!!onSiteDoctorName ? onSiteDoctorName?.split(",")?.join(", ") : ""}
        </Typography>
      </Box>
      <Divider
        variant="fullWidth"
        component="div"
        className={styles.doctorsInfoDevider}
      />
      <Box className={styles.doctorInfoContainer}>
        <Box className={styles.doctorInfo}>
          <Image
            src={remoteDoctorIcon}
            alt="remote-doc-icon"
            width={25}
            height={22}
          />

          <Typography className={styles.label}>
            {SchedulerDoctorsConstants.remote.label}
          </Typography>
        </Box>
        <Typography>
          {!!remoteDoctorName ? remoteDoctorName?.split(",")?.join(", ") : ""}
        </Typography>
      </Box>
    </Box>
  );
};

export default SchedulerDoctorsInfo;
