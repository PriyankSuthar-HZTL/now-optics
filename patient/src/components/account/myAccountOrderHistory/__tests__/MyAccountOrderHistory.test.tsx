import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MyAccountOrderHistoryTable from "../MyAccountOrderHistory";
import { MyAccountOrderHistoryData } from "@/mocks/myAccountOrderHistory.mock";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";
import "@testing-library/jest-dom";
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

const mockData = MyAccountOrderHistoryData;
jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountOrderHistory: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: mockData,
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

describe("testing ", () => {
  it("renders the component correctly", async () => {
    render(
      <MyAccountProvider>
        <MyAccountOrderHistoryTable />
      </MyAccountProvider>
    );
    const comp = await waitFor(() => screen.getByTestId("order-history"));
    expect(comp).toMatchSnapshot();
    expect(comp).toBeInTheDocument();
  });
});
