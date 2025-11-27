import React from "react";
import {
  render,
  waitFor,
  act,
  screen,
  fireEvent,
} from "@testing-library/react";
import "@testing-library/jest-dom";

import MarketingMessageModalTable, {
  handleRequestSort,
} from "../MarketingMessageModalTable";

const results = [
  {
    Id: 2,
    PatientCommunicationPreferenceId: 1,
    PatientId: 2,
    Email: true,
    Sms: true,
    Call: true,
    DateTime: "2023-05-08T10:35:53.3266667",
    ModifiedBy: "System User",
  },
  {
    Id: 6,
    PatientCommunicationPreferenceId: 1,
    PatientId: 2,
    Email: true,
    Sms: true,
    Call: true,
    DateTime: "2023-05-08T10:32:35.94",
    ModifiedBy: "System User",
  },
  {
    Id: 7,
    PatientCommunicationPreferenceId: 1,
    PatientId: 2,
    Email: true,
    Sms: true,
    Call: true,
    DateTime: "2023-05-08T10:32:35.94",
    ModifiedBy: "System User",
  },
  {
    Id: 8,
    PatientCommunicationPreferenceId: 1,
    PatientId: 2,
    Email: false,
    Sms: true,
    Call: true,
    DateTime: "2023-05-08T10:32:35.94",
    ModifiedBy: "System User",
  },
  {
    Id: 9,
    PatientCommunicationPreferenceId: 1,
    PatientId: 2,
    Email: false,
    Sms: false,
    Call: false,
    DateTime: "2023-05-08T10:32:35.94",
    ModifiedBy: "System User",
  },
];

jest.mock("@/service/communication.service", () => ({
  getPatientPreference: jest.fn().mockResolvedValue(Promise.resolve([])),
  updateMarketMessage: jest.fn().mockResolvedValue(Promise.resolve()),
  getMarketMessages: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [...results],
        CurrentPage: 1,
        PageCount: 3,
        PageSize: 10,
        RowCount: 21,
      },
      SuccessMessage: "Patient Notes returned Successfully",
    },
  }),
}));

describe("testing", () => {
  it("renders without errors", () => {
    const setModalOpen = jest.fn();
    const id = 1;

    render(
      <MarketingMessageModalTable
        setModalOpen={setModalOpen}
        id={id}
        title={`Marketing History`}
        patientId="2"
      />
    );
  });

  it("renders heading without errors", () => {
    const setModalOpen = jest.fn();
    const id = 1;

    const { getByTestId } = render(
      <MarketingMessageModalTable
        setModalOpen={setModalOpen}
        id={id}
        title={`Marketing History`}
        patientId="2"
      />
    );

    waitFor(() => {
      const marketMessagesHeading = getByTestId("market-message-heading-text");
      expect(marketMessagesHeading).toBeInTheDocument();
    });
  });

  it("renders all table column without errors", () => {
    const setModalOpen = jest.fn();
    const id = 1;

    const { getByTestId } = render(
      <MarketingMessageModalTable
        setModalOpen={setModalOpen}
        id={id}
        title={`Marketing History`}
        patientId="2"
      />
    );

    waitFor(() => {
      const marketMessagesTableEmail = getByTestId(
        "marketing-message-table-Email"
      );
      expect(marketMessagesTableEmail).toBeInTheDocument();
    });

    waitFor(() => {
      const marketMessagesTableSms = getByTestId("marketing-message-table-Sms");
      expect(marketMessagesTableSms).toBeInTheDocument();
    });
    waitFor(() => {
      const marketMessagesTableCall = getByTestId(
        "marketing-message-table-Call"
      );
      expect(marketMessagesTableCall).toBeInTheDocument();
    });
    waitFor(() => {
      const marketMessagesTableDateTime = getByTestId(
        "marketing-message-table-DateTime"
      );
      expect(marketMessagesTableDateTime).toBeInTheDocument();
    });
    waitFor(() => {
      const marketMessagesTableModifiedBy = getByTestId(
        "marketing-message-table-ModifiedBy"
      );
      expect(marketMessagesTableModifiedBy).toBeInTheDocument();
    });
  });

  it("closes the modal when cross button is clicked", async () => {
    const setModalOpen = jest.fn();
    const id = 1;
    const { getByTestId } = render(
      <MarketingMessageModalTable
        setModalOpen={setModalOpen}
        id={id}
        title={`Marketing History`}
        patientId="2"
      />
    );

    waitFor(() => {
      const crossButton = getByTestId("market-messages-modal-cross-button");
      fireEvent.click(crossButton);
    });
  });

  it("renders all table data without errors", async () => {
    const setModalOpen = jest.fn();
    const id = 1;

    await act(() =>
      Promise.resolve(
        render(
          <MarketingMessageModalTable
            setModalOpen={setModalOpen}
            title={`Marketing History`}
            id={id}
            patientId="2"
          />
        )
      )
    );

    waitFor(() => {
      const messagesTableEmail = screen.getAllByTestId(
        "market-messages-email"
      )[0];
      expect(messagesTableEmail).toBeInTheDocument();
    });

    waitFor(() => {
      const messagesTableSms = screen.getAllByTestId("market-messages-sms")[0];
      expect(messagesTableSms).toBeInTheDocument();
    });

    waitFor(() => {
      const messagesTableCall = screen.getAllByTestId(
        "market-messages-call"
      )[0];
      expect(messagesTableCall).toBeInTheDocument();
    });

    waitFor(() => {
      const messagesTableDateTime = screen.getAllByTestId(
        "market-messages-datetime"
      )[0];
      expect(messagesTableDateTime).toBeInTheDocument();
    });

    waitFor(() => {
      const messagesTableModifiedDateTime = screen.getAllByTestId(
        "market-messages-modifiedDateTime"
      )[0];
      expect(messagesTableModifiedDateTime).toBeInTheDocument();
    });

    waitFor(() => {
      const messagesTableModifiedBy = screen.getAllByTestId(
        "market-messages-modifiedBy"
      )[0];
      expect(messagesTableModifiedBy).toBeInTheDocument();
    });
  });

  it("renders all rows in table without errors", async () => {
    const setModalOpen = jest.fn();
    const id = 1;

    await act(() =>
      Promise.resolve(
        render(
          <MarketingMessageModalTable
            setModalOpen={setModalOpen}
            id={id}
            title={`Marketing History`}
            patientId="2"
          />
        )
      )
    );

    waitFor(() => {
      const marketMessagesRows1 = screen.getAllByTestId("market-message-row");
      const length = results?.length;
      expect(marketMessagesRows1).toHaveLength(length);
    });

    waitFor(() => {
      const marketMessagesRows = screen.getAllByRole("TableRow");
      const length = results?.length + 1;
      expect(marketMessagesRows).toHaveLength(length);
    });
  });

  it("calls handleSort on click sort", async () => {
    const setModalOpen = jest.fn();
    const id = 1;

    await act(() =>
      Promise.resolve(
        render(
          <MarketingMessageModalTable
            setModalOpen={setModalOpen}
            id={id}
            title={`Marketing History`}
            patientId="2"
          />
        )
      )
    );

    waitFor(() => {
      const sortByModifiedBy = screen.getByTestId("sort-click-ModifiedBy");
      fireEvent.click(sortByModifiedBy);
      expect(handleRequestSort).toHaveBeenCalled();
    });
  });
});
