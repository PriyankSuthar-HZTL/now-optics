import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AppointmentsDetails from "../AppointmentsDetails";
import dayjs from "dayjs";
import { AppointmentsDetailsConstant } from "../../../constants/appointmentsDetails.constants";
import { DOCTOR_SCHEDULER_DATE_FORMAT } from "../../../../../host/src/constants/common.constants";
import "@testing-library/jest-dom";

jest.mock("../../../service/appointments.service", () => ({
  getAppointmentDaySummary: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 5,
            Name: "Canceled",
            Count: 15,
          },
          {
            Id: 0,
            Name: "Total",
            Count: 30,
          },
          {
            Id: 0,
            Name: "Other",
            Count: 0,
          },
          {
            Id: 0,
            Name: "InProgress",
            Count: 1,
          },
        ],
        SuccessMessage: "Success",
      },
    })
  ),
}));

describe("AppointmentsDetails component test", () => {
  let open = true;
  const handleClose = jest.fn();
  const date = dayjs(new Date());

  it("It will test if modal is rendered or not", async () => {
    render(
      <AppointmentsDetails open={open} handleClose={handleClose} date={date} />
    );
    const renderedText = screen.getByText(
      `${AppointmentsDetailsConstant.APPOINTMENTS_FOR_TODAY} ${date.format(
        DOCTOR_SCHEDULER_DATE_FORMAT
      )}`
    );
    expect(renderedText).toBeTruthy();
  });

  it("It will test if modal is closed on click of close icon", async () => {
    render(
      <AppointmentsDetails open={open} handleClose={handleClose} date={date} />
    );

    const closeIcon = await waitFor(() => {
      return screen.getByAltText("close");
    });
    fireEvent.click(closeIcon);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
