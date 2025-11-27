import {
  AlertColor,
  Box,
  Divider,
  IconButton,
  Modal,
  Typography,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import styles from "./AppointmentsDetails.module.scss";
import { AppointmentsDetailsConstant } from "../../constants/appointmentsDetails.constants";
import closeIcon from "../../../../assets/Images/icons/crossIcon.svg";
import inProgressIcon from "../../../../assets/Images/icons/inProgressLoader.svg";
import completeIcon from "../../../../assets/Images/icons/checkMarkFilled(complete).svg";
import cancelledIcon from "../../../../assets/Images/icons/stop(cancelled).svg";
import noShowIcon from "../../../../assets/Images/icons/personCross(noShow).svg";
import Image from "next/image";
import {
  AppointmentStatusStateDTO,
  AppointmentsDetailsPropsDTO,
} from "../../types/appointments.types";
import { getAppointmentDaySummary } from "../../service/appointments.service";
import {
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  DOCTOR_SCHEDULER_DATE_FORMAT,
} from "../../../../host/src/constants/common.constants";
import { useSnackBar } from "../../context/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import {
  AppointmentsByStatusDTO,
  GetAppointDaySummaryResponseDTO,
} from "../../types/appointmentsService.types";

import { SideBarContext } from "../../context/SideBarStateContext";

function AppointmentsDetails(props: AppointmentsDetailsPropsDTO) {
  const { open, handleClose, date } = props;
  const { showSnackBar } = useSnackBar();
  const { selectedStoreId } = useContext(SideBarContext);

  const [appointmentsCountByStatus, setAppointmentsCount] =
    useState<AppointmentStatusStateDTO>({
      total: 0,
      other: 0,
      canceled: 0,
      completed: 0,
      noShow: 0,
      reScheduled: 0,
      inProgress: 0,
    });

  const transformData = (data: GetAppointDaySummaryResponseDTO) => {
    const transformedData: AppointmentStatusStateDTO = {
      total: 0,
      other: 0,
      canceled: 0,
      completed: 0,
      noShow: 0,
      reScheduled: 0,
      inProgress: 0,
    };

    data?.Result?.map((item: AppointmentsByStatusDTO) => {
      if (item?.Code === AppointmentsDetailsConstant.STATUS_KEY.TOTAL) {
        transformedData.total = item.Count;
      } else if (item?.Code === AppointmentsDetailsConstant.STATUS_KEY.OTHER) {
        transformedData.other = item.Count;
      } else if (
        item?.Code === AppointmentsDetailsConstant.STATUS_KEY.COMPLETE
      ) {
        transformedData.completed = item.Count;
      } else if (
        item?.Code === AppointmentsDetailsConstant.STATUS_KEY.CANCELLED
      ) {
        transformedData.canceled = item.Count;
      } else if (
        item?.Code === AppointmentsDetailsConstant.STATUS_KEY.IN_PROGRESS
      ) {
        transformedData.inProgress = item.Count;
      } else if (
        item?.Code === AppointmentsDetailsConstant.STATUS_KEY.NO_SHOW
      ) {
        transformedData.noShow = item.Count;
      }
    });

    return transformedData;
  };

  useEffect(() => {
    //  Call API set the data based on date.
    if (!!date && date.isValid() && open && selectedStoreId) {
      getAppointmentDaySummary(
        Number(selectedStoreId),
        date.format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
      )
        .then((response) => {
          const data = response.data;
          const transFormedData = transformData(data);
          setAppointmentsCount(transFormedData);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date && open, selectedStoreId]);

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="appointments-details-modal"
        aria-describedby="appointments-details-modal-description"
        className={styles.appointmentsDetailsModal}
      >
        <Box className={styles.appintmentsDetailsWrapper}>
          <Box className={styles.appintmentsDetailsHeadWrapper}>
            <Typography className={styles.heading}>
              {AppointmentsDetailsConstant.APPOINTMENTS_FOR_TODAY}&nbsp;
              {date?.format(DOCTOR_SCHEDULER_DATE_FORMAT)}
            </Typography>
            <IconButton onClick={handleClose}>
              <Image src={closeIcon} height={12} width={12} alt="close" />
            </IconButton>
          </Box>
          <Divider
            orientation="horizontal"
            className={styles.appintmentsDetailsHeadDevider}
          />
          <Box className={styles.appintmentsDetailsContentWrapper}>
            <Box className={styles.appointmentFiguresWrapper}>
              <Box>
                <Typography className={styles.figureData}>
                  {AppointmentsDetailsConstant.TOTAL_APPOINTMENTS}
                  &nbsp;{appointmentsCountByStatus.total}
                </Typography>
              </Box>
              <Box>
                <Typography className={styles.figureData}>
                  {appointmentsCountByStatus.other}&nbsp;
                  {AppointmentsDetailsConstant.OTHERS}
                </Typography>
              </Box>
            </Box>
            <Box className={`cardSection ${styles.appointmentsFigureByStatusWrapper}`}>
              <Box className={styles.appointmentsByStatus}>
                <Box>
                  <Image
                    src={inProgressIcon}
                    width={20}
                    height={20}
                    alt="in-progress"
                  />
                  <Typography className={styles.status}>
                    {AppointmentsDetailsConstant.IN_PROGRESS}
                  </Typography>
                  <Typography className={styles.numberOfAppointments}>
                    {appointmentsCountByStatus.inProgress}
                  </Typography>
                </Box>
                <Box>
                  <Image
                    src={completeIcon}
                    width={20}
                    height={20}
                    alt="complete"
                  />
                  <Typography className={styles.status}>
                    {AppointmentsDetailsConstant.COMPLETE}
                  </Typography>
                  <Typography className={styles.numberOfAppointments}>
                    {appointmentsCountByStatus.completed}
                  </Typography>
                </Box>
              </Box>

              <Box className={styles.appointmentsByStatus}>
                <Box>
                  <Image
                    src={cancelledIcon}
                    width={20}
                    height={20}
                    alt="cancelled"
                  />
                  <Typography className={styles.status}>
                    {AppointmentsDetailsConstant.CANCELLED}
                  </Typography>
                  <Typography className={styles.numberOfAppointments}>
                    {appointmentsCountByStatus.canceled}
                  </Typography>
                </Box>
                <Box>
                  <Image
                    src={noShowIcon}
                    width={17.25}
                    height={19}
                    alt="no-show"
                  />
                  <Typography className={styles.status}>
                    {AppointmentsDetailsConstant.NO_SHOW}
                  </Typography>
                  <Typography className={styles.numberOfAppointments}>
                    {appointmentsCountByStatus.noShow}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Modal>
    </>
  );
}

export default AppointmentsDetails;
