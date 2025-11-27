import React from "react";
import {
  act,
  render,
  screen,
  waitFor,
  fireEvent,
} from "@testing-library/react";
import ActivityTable, { handleRequestSort } from "../ActivityTable";

const results = [
  {
    Id: 6,
    EmailSentOn: "2023-06-27T00:00:00",
    SmsSentOn: "2023-06-27T00:00:00",
    Channel: "Email / SMS",
    NotificationMessage:
      "Demographic Change: MyAccount Consent For 18+ Age, Reminder",
    Status: "Email: Sent / SMS: Not Sent",
  },
  {
    Id: 10,
    EmailSentOn: "0001-01-01T00:00:00",
    SmsSentOn: "0001-01-01T00:00:00",
    Channel: "Email / SMS",
    NotificationMessage: "Demographic Change: Invalid Email Update",
    Status: "Email: Not Sent / SMS: Not Sent",
  },
  {
    Id: 11,
    EmailSentOn: "0001-01-01T00:00:00",
    SmsSentOn: "0001-01-01T00:00:00",
    Channel: "Email / SMS",
    NotificationMessage: "Demographic Change: Invalid Email Update",
    Status: "Email: Not Sent / SMS: Not Sent",
  },
];

jest.mock("@/service/communication.service", () => ({
  getMarketingActivity: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: results,
        CurrentPage: 1,
        PageCount: 3,
        PageSize: 10,
        RowCount: 21,
      },
      SuccessMessage: "Patient Communication Log returned successfully",
    },
  }),
}));

describe("testing", () => {
  it("renders without errors", () => {
    render(<ActivityTable patientId="2" />);
  });

  it("calls handleSort on click sort", async () => {
    const setModalOpen = jest.fn();
    const id = 1;

    await act(() => Promise.resolve(render(<ActivityTable patientId="2" />)));

    const sortByNotificationMessage = screen.getByTestId(
      "activity-table-sort-NotificationMessage"
    );
    fireEvent.click(sortByNotificationMessage);

    waitFor(() => {
      expect(handleRequestSort).toHaveBeenCalled();
    });
  });
});
