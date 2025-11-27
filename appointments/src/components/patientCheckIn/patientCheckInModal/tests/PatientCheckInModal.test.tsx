import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import PatientCheckInModal from "../PatientCheckInModal";

jest.mock("../../../../service/appointments.service", () => ({
  getPatientCheckInGrid: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [],
          CurrentPage: 1,
          PageCount: 0,
          PageSize: 10,
          RowCount: 0,
        },
        SuccessMessage: "Success",
      },
    })
  ),
}));

jest.mock("../../../../service/appointments.service", () => ({
  getAppointmentStatusesManual: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 2,
            Code: "Arrived",
            Description: "Arrived",
          },
          {
            Id: 5,
            Code: "Canceled",
            Description: "Canceled",
          },
        ],
        SuccessMessage: "Appointment status get successfully",
      },
    })
  ),
}));

jest.mock("../../../../service/appointments.service", () => ({
  updateAppointmentStatus: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: true,
        SuccessMessage: "Status Updated Successfully",
      },
    })
  ),
}));

describe("PatientCheckInModal component testing", () => {
  test("testing PatientCheckInModal", () => {
    render(<PatientCheckInModal open={true} handleClose={jest.fn} />);
  });
});
