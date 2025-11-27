import React, { FC, useEffect, useState } from "react";
import LeftSideOfBEE from "./LeftSideOfBEE";
import LeftSideOfUser from "./LeftSideOfUser";
import dayjs from "dayjs";
import style from "./Steps.module.scss";
import { Grid } from "@mui/material";

import {
  PatientResponseDTO,
  StoreDetails,
  TypeOfExamDTO,
  WalkInSlotDTO,
} from "@/types/bookEyeExamSteps.types";
import {
  AppEvents,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  ISD_CODE,
} from "../../../../../host/src/constants/common.constants";

const FirstStep: FC<{
  stepCount: number;
  setStepCount: (step: number) => void;
}> = ({ stepCount, setStepCount }) => {
  const [dob, setDob] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [selectedCountryCode, setSelectedCountryCode] =
    useState<string>(ISD_CODE);
  const [storeDetails, setStoreDetails] = useState<StoreDetails | null>(null);
  const [walkInSlotDetails, setWalkInSlotDetails] =
    useState<WalkInSlotDTO | null>(null);
  const [appointmentType, setAppointmentType] = useState<TypeOfExamDTO | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    dayjs().format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
  );
  const [existingPatient, setExistingPatient] = useState<PatientResponseDTO>();

  const updateStoreDetails = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (storeDetails) {
      setStoreDetails(JSON.parse(storeDetails));
    }
  };

  useEffect(() => {
    updateStoreDetails();
  }, []);

  useEffect(() => {
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      setStepCount(0);
      updateStoreDetails();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className={style.bookEyeExamWrapper}>
        <Grid
          container
          className={style.firstStepWrapper}
          spacing={4}
          justifyContent={"center"}
        >
          <Grid item xs={12} sm={10} md={8} className={style.gridItem}>
            {!stepCount ? (
              <LeftSideOfBEE
                dob={dob}
                stepCount={stepCount}
                setStepCount={(step) => setStepCount(step)}
                setDob={(date: string) => setDob(date)}
                storeDetails={storeDetails}
                setAppointmentType={setAppointmentType}
                appointmentType={appointmentType}
                setSelectedDate={setSelectedDate}
                selectedDate={selectedDate}
                walkInSlotDetails={walkInSlotDetails as WalkInSlotDTO}
                setWalkInSlotDetails={setWalkInSlotDetails}
              />
            ) : (
              <LeftSideOfUser
                stepCount={stepCount}
                setStepCount={(step) => setStepCount(step)}
                dob={dob}
                setDob={(date: string) => setDob(date)}
                storeDetails={storeDetails!}
                phoneNumber={phoneNumber}
                setPhoneNumber={setPhoneNumber}
                appointmentType={appointmentType!}
                selectedDate={selectedDate}
                setSelectedCountryCode={setSelectedCountryCode}
                selectedCountryCode={selectedCountryCode}
                setExistingPatient={setExistingPatient}
                existingPatient={existingPatient}
                walkInSlotDetails={walkInSlotDetails as WalkInSlotDTO}
              />
            )}
          </Grid>
        </Grid>
      </div>
    </>
  );
};

export default FirstStep;
