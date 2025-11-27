import AppointmentHistory from "../AppointmentHistory";
import { act, fireEvent, render } from "@testing-library/react";
import React from "react";

jest.mock("../../../service/appointments.service", () => ({
  getAppointmentHistory: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 202,
              AppointmentId: 115,
              AddedOn: "2023-09-12T04:47:31.8688461",
              CreatedAt: "Stanton Optical - Mishawaka(0001)",
              EmployeeName: "System User",
              BookingSource: "Store",
              Details: "Appointment created for patient",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 1,
        },
        SuccessMessage: "",
      },
    })
  ),
}));

describe("AppointmentHisory component test", () => {
  it("renders without errors", () => {
    render(<AppointmentHistory handleClose={jest.fn()} open={true} id={155} />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId, getByText } = render(
      <AppointmentHistory handleClose={jest.fn()} open={true} id={155} />
    );
    const column = getByTestId("sort-click-addedOn");
    act(() => {
      fireEvent.click(column);
    });
  });
});
