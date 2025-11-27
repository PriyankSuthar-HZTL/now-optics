import style from "./PatientInsurance.module.scss";
import React from "react";
import AddInsurance from "./addInsurance/AddInsurance";
import PatientInsuranceGrid from "./patientInsuranceGrid/PatientInsuranceGrid";
import { PatientInsuranceGridDataType } from "@/types/Patient.types";

const PatientInsurance = (props: { patientId: string }) => {
  const [isAddNewPlanSection, setIsAddNewPlanSection] =
    React.useState<boolean>(false);
  const [rowDataEditForInsurance, setRowDataEditForInsurance] =
    React.useState<PatientInsuranceGridDataType | null>(null);
  const [isCopyInsurance, setIsCopyInsurance] = React.useState<boolean>(false);

  React.useEffect(() => {
    setIsAddNewPlanSection(false);
    setRowDataEditForInsurance(null);
  }, []);

  return (
    <div className={style.insuranceContainer}>
      {!isAddNewPlanSection ? (
        <PatientInsuranceGrid
          patientId={props.patientId}
          setIsAddNewPlanSection={setIsAddNewPlanSection}
          setRowDataEditForInsurance={setRowDataEditForInsurance}
          setIsCopyInsurance={setIsCopyInsurance}
        />
      ) : (
        <AddInsurance
          setIsAddNewPlanSection={setIsAddNewPlanSection}
          patientId={props.patientId}
          rowDataEditForInsurance={rowDataEditForInsurance}
          setRowDataEditForInsurance={setRowDataEditForInsurance}
          setIsCopyInsurance={setIsCopyInsurance}
          isCopyInsurance={isCopyInsurance}
        />
      )}
    </div>
  );
};

export default PatientInsurance;
