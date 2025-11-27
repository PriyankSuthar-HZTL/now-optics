import React from "react";
import { render } from "@testing-library/react";
import PatientCommunication from "../PatientCommunication";

describe("testing", () => {
  it("renders without errors", () => {
    render(<PatientCommunication patientId="2" />);
  });
});
