import React from "react";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import { FunctionComponent } from "react";
import dynamic from "next/dynamic";

import { Box } from "@mui/material";
import DoctorSchedulerComp from "./DoctorSchedulerComp";
import DoctorSchedulerContextProvider from "../../context/DoctorSchedulerContext";
import { AddEditScheduleAlertContextProvider } from "../../context/AddEditScheduleAlertContext";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const DoctorScheduler = () => {
  const loading = useAxiosLoader();

  return (
    <Box>
      <AddEditScheduleAlertContextProvider>
        <DoctorSchedulerContextProvider>
          <BackdropLoader openLoader={loading} />
          <DoctorSchedulerComp />
        </DoctorSchedulerContextProvider>
      </AddEditScheduleAlertContextProvider>
    </Box>
  );
};

export default DoctorScheduler;
