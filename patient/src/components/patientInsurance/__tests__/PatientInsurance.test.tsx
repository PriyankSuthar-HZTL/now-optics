import * as React from "react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import PatientInsurance from "../PatientInsurance";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

describe("testing", () => {
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <PatientInsurance patientId="2" />
      </SnackBarProvider>
    );
  });
});
