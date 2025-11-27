import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Cart from "../Cart";
import "@testing-library/jest-dom/extend-expect";
import { store } from "@root/host/src/store/store";
import { Provider } from "react-redux";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

describe("Cart", () => {
  beforeEach(() => {
    render(
      <SnackBarProvider>
        <Provider store={store}>
          <Cart />
        </Provider>
      </SnackBarProvider>
    );
  });

  it("renders the cart heading", () => {
    const heading = screen.getByTestId("cart-heading");
    expect(heading).toBeInTheDocument();
  });

  it("renders the 'Continue shopping' link", () => {
    const link = screen.getByText(/Continue shopping/i);
    expect(link).toBeInTheDocument();
  });

  it("renders the estimated deliery section", () => {
    const shippingHeading = screen.getByTestId("estimated-delivery-heading");
    expect(shippingHeading).toBeInTheDocument();

    const truckIcon = screen.getByAltText("truck-icon");
    expect(truckIcon).toBeInTheDocument();

    const deliveryText = screen.getByTestId("estimated-delivery-text");
    expect(deliveryText).toBeInTheDocument();
  });

  it("renders the order summary section", () => {
    const summaryHeading = screen.getByText(/Order Summary/i);
    expect(summaryHeading).toBeInTheDocument();

    const orderName = screen.getByText(/Add Eyewear Protection Plan/i);
    expect(orderName).toBeInTheDocument();

    const subtotal = screen.getByText(/Subtotal:/i);
    expect(subtotal).toBeInTheDocument();

    const tax = screen.getByText(/Tax:/i);
    expect(tax).toBeInTheDocument();

    const total = screen.getByTestId("summary-total");
    expect(total).toBeInTheDocument();

    const secureCheckoutBtn = screen.getByRole("button", {
      name: /SECURE CHECKOUT/i,
    });
    expect(secureCheckoutBtn).toBeInTheDocument();
  });

  it("click checkout button", () => {
    const button = screen.getByTestId("cart-checkout-button");
    fireEvent.click(button);
  });
});
