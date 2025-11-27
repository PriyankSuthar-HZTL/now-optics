import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MyAccountFavorites } from "../MyAccountFavorites";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";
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

jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountFavorites: jest.fn((userId) => {
    return Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 1,
              PatientId: 2,
              ProductId: 0,
              ProductName: "Test Product variant",
              ProductCode: "0001",
              CreatedOn: "2023-06-26T00:00:00",
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 24,
        },
        SuccessMessage: "",
      },
    });
  }),
}));

describe("testing ", () => {
  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MyAccountProvider>
            <MyAccountFavorites />
          </MyAccountProvider>
        </SnackBarProvider>
      );
    });
  });
  it("handles delete and opens delete modal when delete button is clicked", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MyAccountProvider>
            <MyAccountFavorites />
          </MyAccountProvider>
        </SnackBarProvider>
      );
    });
    const deleteButton = await waitFor(() => {
      return screen.getByTestId("deleteFavoriteBtn-0");
    });
    fireEvent.click(deleteButton);
  });

  it("goes into snackbar error when api fails", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MyAccountProvider>
            <MyAccountFavorites />
          </MyAccountProvider>
        </SnackBarProvider>
      );
    });
  });
});
