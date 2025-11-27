import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  act,
} from "@testing-library/react";
import { updateMarketMessage } from "@/service/communication.service";

import PreferencesTable, { handleChange } from "../PreferencesTable";

const results = [
  {
    Id: 1,
    Type: "Marketing Messages",
    TypeDetails: "Promotional Offers, Product launches, Highlights",
    Email: true,
    Sms: true,
    Call: true,
    DateTime: "2023-07-25T04:10:43.1936063",
    Associate: null,
  },
  {
    Id: 2,
    Type: "Notifications",
    TypeDetails: "Reminders, Appointments, Orders",
    Email: true,
    Sms: true,
    Call: true,
    DateTime: "2023-07-21T06:33:50.3151444",
    Associate: "System User",
  },
];

jest.mock("@/service/communication.service", () => ({
  getPatientPreference: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: results,
      SuccessMessage: "Patient Notes returned Successfully",
    },
  }),
  updateMarketMessage: jest.fn().mockResolvedValue({
    status: 200,
  }),
  getMarketMessages: jest.fn().mockResolvedValue([]),
}));

describe("testing", () => {
  it("renders without errors", () => {
    render(<PreferencesTable patientId="2" />);
  });

  it("calls handleChange on click switch", async () => {
    await act(() =>
      Promise.resolve(render(<PreferencesTable patientId="2" />))
    );

    waitFor(() => {
      const emailSwitch = screen.getByTestId("preference-table-email-2");
      fireEvent.click(emailSwitch);
      expect(handleChange).toHaveBeenCalled();
    });

    waitFor(() => {
      const smsSwitch = screen.getByTestId("preference-table-sms-2");
      fireEvent.click(smsSwitch);
      expect(handleChange).toHaveBeenCalled();
    });

    waitFor(() => {
      const callSwitch = screen.getByTestId("preference-table-call-2");
      fireEvent.click(callSwitch);
      expect(handleChange).toHaveBeenCalled();
    });
  });

  it("calls handleChange", async () => {
    const event1 = {
      target: { name: "email", checked: false },
    };
    const getCommunicationPreference = jest.fn();
    const showSnackBar = jest.fn();

    handleChange(
      event1,
      1,
      results,
      getCommunicationPreference,
      showSnackBar,
      "2"
    );
    waitFor(() => {
      expect(updateMarketMessage).toHaveBeenCalled();
    });

    const event2 = { target: { name: "sms", checked: false } };
    handleChange(
      event2,
      1,
      results,
      getCommunicationPreference,
      showSnackBar,
      "2"
    );

    waitFor(() => {
      expect(updateMarketMessage).toHaveBeenCalled();
    });

    const event3 = { target: { name: "call", checked: false } };
    handleChange(
      event3,
      1,
      results,
      getCommunicationPreference,
      showSnackBar,
      "2"
    );

    waitFor(() => {
      expect(updateMarketMessage).toHaveBeenCalled();
    });
  });

  it("calls handleChange and fails", async () => {
    jest.mock("@/service/communication.service", () => ({
      updateMarketMessage: jest.fn().mockRejectedValue({
        response: { data: { Error: { Message: "failed" } } },
      }),
    }));
    const event1 = { target: { name: "email", checked: false } };
    const getCommunicationPreference = jest.fn();
    const showSnackBar = jest.fn();

    handleChange(
      event1,
      1,
      results,
      getCommunicationPreference,
      showSnackBar,
      "2"
    );
    waitFor(() => {
      expect(updateMarketMessage).toHaveBeenCalled();
    });
    waitFor(() => {
      expect(showSnackBar).toHaveBeenCalled();
    });
  });
});
