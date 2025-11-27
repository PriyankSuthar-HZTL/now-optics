import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import Checkout from "../Checkout";
import { Provider } from "react-redux";
import { store } from "@root/host/src/store/store";
import "@testing-library/jest-dom/extend-expect";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(),
}));

describe("Checkout", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch and display user type after rendering", async () => {
    const userType = "customer";
    require("@root/host/src/utils/getSessionData").getDetails.mockResolvedValueOnce(
      { authData: { userType } }
    );

    render(
      <SnackBarProvider>
        <Provider store={store}>
          <Checkout />
        </Provider>
      </SnackBarProvider>
    );

    await waitFor(() =>
      expect(
        require("@root/host/src/utils/getSessionData").getDetails
      ).toHaveBeenCalledTimes(1)
    );

    expect(screen.getByText("Checkout")).toBeInTheDocument();
  });

  it("should display a back button to cart", async () => {
    render(
      <SnackBarProvider>
        <Provider store={store}>
          <Checkout />
        </Provider>
      </SnackBarProvider>
    );

    expect(screen.getByTestId("back-button")).toBeInTheDocument();
  });
});
