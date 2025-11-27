import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import MyAccountAppointmentsTable from "../MyAccountAppointments";
import "@testing-library/jest-dom";
import { MyAccountProvider } from "../../../../contexts/MyAccount/MyAccountContext";
jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountAppointments: jest.fn(() =>
    // TODO -need to move it to mocks, need to find solution, it was giving error
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 2,
              Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
              DateAndTime: "2023-10-08T10:34:59.0433333",
              Type: "Eye Exam",
              Status: "Rescheduled",
            },
            {
              Id: 2,
              Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
              DateAndTime: "2023-10-08T10:34:59.0433333",
              Type: "Eye Exam",
              Status: "Canceled",
            },
            {
              Id: 2,
              Location: "0001|Mishawaka|Stanton Optical - Mishawaka",
              DateAndTime: "2023-10-08T10:34:59.0433333",
              Type: "Eye Exam",
              Status: "Canceled",
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 24,
        },
        SuccessMessage: "",
      },
    })
  ),
}));
const userData = {
  authData: {
    PatientId: "123",
    StoreId: "1",
  },
};
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: "",
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
    };
  },
}));
jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(() => Promise.resolve({ authData: { PatientId: "2" } })),
}));

describe("testing ", () => {
  it("renders the component correctly", async () => {
    render(
      <MyAccountProvider>
        <MyAccountAppointmentsTable />
      </MyAccountProvider>
    );
    const comp = await waitFor(() => screen.getByTestId("appointments"));
    expect(comp).toBeInTheDocument();
  });

  it("triggers sorting when table header is clicked for status and is in descending order", async () => {
    render(
      <MyAccountProvider>
        <MyAccountAppointmentsTable />
      </MyAccountProvider>
    );
    const sortIcon = await waitFor(() =>
      screen.getByTestId("sort-click-Status")
    );
    fireEvent.click(sortIcon);
    const item = await waitFor(() => screen.getByTestId("status-0"));
    expect(item.innerHTML).toBe("Rescheduled");
  });

  it("triggers sorting when table header is clicked for status and is in ascending order", async () => {
    render(
      <MyAccountProvider>
        <MyAccountAppointmentsTable />
      </MyAccountProvider>
    );
    const sortIcon = await waitFor(() =>
      screen.getByTestId("sort-click-Status")
    );
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
    const item = await waitFor(() => screen.getByTestId("status-2"));
    expect(item.innerHTML).toBe("Canceled");
  });

  it("opens popover when clicked", async () => {
    render(
      <MyAccountProvider>
        <MyAccountAppointmentsTable />
      </MyAccountProvider>
    );
    const popoverIcon = await waitFor(() => screen.getByTestId("0-popover"));
    fireEvent.click(popoverIcon);
    const item = await waitFor(() => screen.getByTestId("Reschedule"));
    expect(item).toBeInTheDocument();
  });

  it("opens cancel modal when clicked on cancel", async () => {
    render(
      <MyAccountProvider>
        <MyAccountAppointmentsTable />
      </MyAccountProvider>
    );
    const popoverIcon = await waitFor(() => screen.getByTestId("0-popover"));
    fireEvent.click(popoverIcon);
    const cancelItem = await waitFor(() => screen.getByTestId("Cancel"));
    fireEvent.click(cancelItem);
    const cancelModal = await waitFor(() => screen.getByTestId("cancel-modal"));
    expect(cancelModal).toBeInTheDocument();
  });
});
