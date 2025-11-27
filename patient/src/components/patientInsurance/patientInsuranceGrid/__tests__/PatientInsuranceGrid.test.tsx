import * as React from "react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import PatientInsuranceGrid from "../PatientInsuranceGrid";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { PatientInsuranceGridProps } from "@/types/Patient.types";

describe("testing", () => {
  const props: PatientInsuranceGridProps = {
    patientId: "2",
    setIsAddNewPlanSection: jest.fn(),
  };
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <PatientInsuranceGrid {...props} />
      </SnackBarProvider>
    );
  });
});
