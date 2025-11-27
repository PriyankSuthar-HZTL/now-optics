import dayjs, { Dayjs } from "dayjs";
import dynamic from "next/dynamic";
import React, { FC, FunctionComponent, useEffect, useState } from "react";
import useNonInitialEffect from "../../../../../host/src/hooks/useNonInitialEffect";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { AlertColor, Box, Button, IconButton, Modal } from "@mui/material";

import { useSnackBar } from "@/context/SnackbarContext";

import style from "./Steps.module.scss";

import {
  GetAllWebSchedulerVisibleAppointmentTypes,
  getNextSlotForWalkinPatient,
} from "@/service/storeLocator.service";

import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import {
  BookEyeExamStepProps,
  TypeOfExamDTO,
} from "@/types/bookEyeExamSteps.types";

import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { STORE_ERROR_MESSAGE } from "../../../../../host/src/constants/store.constants";
import Link from "next/link";
import { SelfCheckInConstants as Constants } from "@/constants/selfCheckIn.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LeftSideOfBEE: FC<BookEyeExamStepProps> = ({
  dob,
  setStepCount,
  setDob,
  storeDetails,
  setAppointmentType,
  appointmentType,
  setSelectedDate,
  selectedDate,
  walkInSlotDetails,
  setWalkInSlotDetails,
}) => {
  const { showSnackBar } = useSnackBar();
  const [timeSlotUnavailable, setTimeSlotUnavailable] = useState(false);
  const [isDobErr, setIsDobErr] = useState(false);
  const [dobErrMsg, setDobErrMsg] = useState(ERROR_MESSAGE.DOB);
  const [typeOfExam, setTypeOfExam] = useState<TypeOfExamDTO[]>([]);

  const [slotNotAvaliable, setSlotNotAvailable] = useState<string>(
    Constants.MESSAGES.APPOINTMENT_BOOKING_FAILED_DEFAULT
  );

  const handleClose = () => {
    setTimeSlotUnavailable(false);
    setSlotNotAvailable(Constants.MESSAGES.APPOINTMENT_BOOKING_FAILED_DEFAULT);
  };

  const getAllWebSchedulerVisibleAppointment = () => {
    GetAllWebSchedulerVisibleAppointmentTypes()
      .then((response) => {
        const data = response.data;
        if (data?.Result) {
          setTypeOfExam(data.Result);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.message
            ? err.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    getAllWebSchedulerVisibleAppointment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAvaliableSlotsHandler = async (
    appointmentTypeId: number,
    storeId: number
  ) => {
    setWalkInSlotDetails(null);
    if (!!!dob || dob === "null" || dob === "undefined") {
      return;
    }
    try {
      const response = await getNextSlotForWalkinPatient(
        storeId,
        appointmentTypeId,
        dob
      );
      const slotDetails = response.data.Result;
      setWalkInSlotDetails(slotDetails);
      setSelectedDate(dayjs(slotDetails.SlotStart).format(DATE_FORMAT));
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.Error?.Message ||
        ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      setSlotNotAvailable(errorMessage);
      setTimeSlotUnavailable(true);
    }
  };

  useNonInitialEffect(() => {
    if (appointmentType && dob && storeDetails) {
      getAvaliableSlotsHandler(appointmentType.Id, storeDetails.Id);
    }
  }, [appointmentType, dob, storeDetails]);

  const validateSlotBooking = () => {
    if (dob && selectedDate && appointmentType && storeDetails) {
      setIsDobErr(false);
      return true;
    } else {
      if (!dob) {
        setIsDobErr(true);
        setDobErrMsg(ERROR_MESSAGE.DOB);
      } else if (!appointmentType) {
        showSnackBar(
          "Please select appointment type",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (!storeDetails) {
        showSnackBar(
          "Please select a store",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    }
    return false;
  };

  const nextButtonHandler = () => {
    if (validateSlotBooking()) {
      if (walkInSlotDetails) {
        window.scrollTo({
          top: 20,
          behavior: "smooth",
        });
        setStepCount(1);
      } else if (appointmentType?.Id && storeDetails?.Id) {
        getAvaliableSlotsHandler(appointmentType?.Id, storeDetails?.Id);
      }
    }
  };

  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );

  return (
    <div className={style.leftSideBEEWrapper}>
      {typeOfExam?.length ? (
        <>
          <Box className={style.bookEyeExamTitle}>
            What type of exam do you need?
          </Box>

          <Box className={style.typeofExams}>
            {typeOfExam?.map((item: TypeOfExamDTO, i) => {
              return (
                <Button
                  size="large"
                  key={item.Id}
                  variant="outlined"
                  className={
                    item.Id === appointmentType?.Id
                      ? style.bookEyeExamActionBtnTitleSelected
                      : style.bookEyeExamActionBtnTitle
                  }
                  onClick={() => {
                    setAppointmentType(item);
                  }}
                >
                  <span className={style.bookEyeExamActionBtnTitleText}>
                    {item.Description}
                  </span>
                  {item.WebHelpText && (
                    <span className={style.bookEyeExamActionBtnSubTitle}>
                      {item.WebHelpText}
                    </span>
                  )}
                </Button>
              );
            })}
          </Box>

          <Box className={style.bookEyeExamDOB}>
            <Box className={style.bookEyeExamDOBTitle}>
              Enter Patient’s Date of Birth
            </Box>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DesktopDatePicker<Dayjs>
                disableFuture
                format={DATE_FORMAT}
                value={dob ? dayjs(dob) : null}
                minDate={dayjs(dobMinDate)}
                onChange={(value, context) => {
                  if (!context.validationError) {
                    setIsDobErr(false);
                    setDob(
                      dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
                    );
                  } else {
                    setIsDobErr(true);
                    setDobErrMsg(ERROR_MESSAGE.INVALID_DOB);
                  }
                }}
                onAccept={(value) => {
                  setIsDobErr(false);
                  setDob(dayjs(value).format(DOCTOR_SCHEDULER_API_DATE_FORMAT));
                }}
                className={style.bookEyeExamDOBInput}
                sx={{
                  ".Mui-selected": {
                    backgroundColor: "var(--tertiary-color) !important",
                  },
                }}
              />
            </LocalizationProvider>
            {isDobErr ? (
              <Box className={style.dobErrorMsg}>{dobErrMsg}</Box>
            ) : null}
          </Box>
        </>
      ) : (
        <></>
      )}
      <Box mt={6} className={style.bookEyeExamNextBtnWrapper}>
        <Modal
          open={timeSlotUnavailable}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box className={style.modalWrapper}>
            <Box className={style.crossBtn}>
              <IconButton onClick={handleClose}>
                <IconSVG
                  width="10"
                  height="10"
                  viewBox="0 0 16 16"
                  fill="var(--black)"
                  name="modal_cross"
                />
              </IconButton>
            </Box>
            <Box className={style.modalInner}>
              <Box className={style.bookEyeExamModalTitle}>
                Timeslot not available
              </Box>
              <Box mt={2} className={style.bookEyeExamModalSubTitle}>
                {slotNotAvaliable}
              </Box>

              <Box mt={6}>
                <Link href="contact-us" className={style.modalACtionBtn}>
                  CONTACT US
                </Link>
              </Box>
            </Box>
          </Box>
        </Modal>

        <Button
          className={style.bookEyeExamNextBtn}
          endIcon={
            <IconSVG
              width="8"
              height="11"
              viewBox="0 0 10 15"
              fill="none"
              name="arrow_right"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          }
          onClick={nextButtonHandler}
        >
          Next
        </Button>
      </Box>
    </div>
  );
};

export default LeftSideOfBEE;
