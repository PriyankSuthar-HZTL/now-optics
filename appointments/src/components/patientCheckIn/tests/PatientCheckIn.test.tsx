import { render, screen } from "@testing-library/react";
import PatientCheckIn from "../PatientCheckIn";
import "@testing-library/jest-dom";

describe("PatientCheckIn component testing", () => {
  test("testing PatientCheckIn", () => {
    render(<PatientCheckIn />);

    const buttonElement = screen.getByTestId("patient-checkin-button");
    expect(buttonElement).toBeInTheDocument();
  });
});
