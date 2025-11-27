import React, { FunctionComponent, useState } from "react";
import Steps from "./steps/Steps";
import EyeExamHeader from "./header/EyeExamHeader";
import EyeExamFooter from "./footer/EyeExamFooter";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import dynamic from "next/dynamic";
import { SnackBarProvider } from "@/context/SnackbarContext";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const BookEyeExamSteps = () => {
  const [stepCount, setStepCount] = useState(0);
  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <div>
        <EyeExamHeader stepCount={stepCount} />
        <Steps
          stepCount={stepCount}
          setStepCount={(step) => setStepCount(step)}
        />
        <EyeExamFooter />
        <BackdropLoader openLoader={loading} />
      </div>
    </SnackBarProvider>
  );
};

export default BookEyeExamSteps;
