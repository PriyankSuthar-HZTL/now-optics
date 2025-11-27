import dynamic from "next/dynamic";
import React, { FC, FunctionComponent } from "react";

import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import {
  Box,
  Step,
  StepIconProps,
  StepLabel,
  Stepper,
  styled,
} from "@mui/material";

import style from "./EyeExamHeader.module.scss";

import { BreadcrumbProps } from "../../../../../host/src/types/Breadcrumb.types";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

export const links = [
  { label: "Home", href: "/" },
  { label: "WalkIn", href: "/walk-in" },
];

const steps = ["Step 1", "Step 2"];

function QontoStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  return (
    <div
      className={style.QontoStepIconRoot}
      style={{
        color: active ? "var(--secondary-color)" : "var(--tertiary-text)",
      }}
    >
      <div className={style.QontoStepIconCircle} />
    </div>
  );
}
const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: "calc(-50% + 16px)",
    right: "calc(50% + 16px)",
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: "var(--tertiary-color)",
    },
  },

  [`& .${stepConnectorClasses.line}`]: {
    borderTopWidth: 3,
    borderRadius: 1,
  },
}));

const EyeExamHeader: FC<{
  stepCount: number;
}> = ({ stepCount }) => {
  return (
    <>
      <Breadcrumb links={links} />
      <div className={style.eyeExamHeaderWrapper}>
        <Box className={style.eyeExamHeaderTitle}>Walk-In</Box>
        <Box>
          <Stepper
            activeStep={stepCount}
            alternativeLabel
            connector={<QontoConnector />}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel StepIconComponent={QontoStepIcon}>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      </div>
    </>
  );
};

export default EyeExamHeader;
