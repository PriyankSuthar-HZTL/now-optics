import * as React from "react";
import PatientRxTabs from "./patientRxTab/PatientRxTab";

const PatientRx = (props: { patientId: string }) => {
  return (
    <div>
      <PatientRxTabs patientId={props?.patientId} />
    </div>
  );
};

export default PatientRx;
