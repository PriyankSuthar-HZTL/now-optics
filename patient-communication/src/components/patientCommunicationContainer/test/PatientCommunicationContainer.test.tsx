import React from "react";
import { render } from "@testing-library/react";
import PatientCommunicationContainer from "../PatientCommunicationContainer";
import "@testing-library/jest-dom/extend-expect";

describe("PatientCommunicationContainer", () => {
  it("renders correctly", () => {
    render(<PatientCommunicationContainer />);
  });
});
