import React from "react";
import { fireEvent, render } from "@testing-library/react";
import PatientAppointments from "../PatientAppointments";

describe("testing", () => {
  it("renders without errors", () => {
    render(<PatientAppointments />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId, getByText } = render(<PatientAppointments />);
    const column = getByTestId("sort-click-bookingID");
    fireEvent.click(column);
  });
});
