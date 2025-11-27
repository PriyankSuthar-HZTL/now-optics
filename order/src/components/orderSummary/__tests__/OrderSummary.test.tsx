// OrderSummary.test.js
import React from "react";
import { render } from "@testing-library/react";
import OrderSummary from "../OrderSummary";
import "@testing-library/jest-dom/extend-expect";

describe("OrderSummary", () => {
  test("renders success message", () => {
    const { getByText } = render(<OrderSummary />);
    const successHeading = getByText("Success!");
    expect(successHeading).toBeInTheDocument();
  });

  test("renders order details", () => {
    const { getByTestId } = render(<OrderSummary />);
    const orderNumber = getByTestId("orderNumber");
    const estimatedDelivery = getByTestId("estimatedDelivery");
    expect(orderNumber).toBeInTheDocument();
    expect(estimatedDelivery).toBeInTheDocument();
  });

  test("renders shipping details", () => {
    const { getByText, getByTestId } = render(<OrderSummary />);
    const shippingHeading = getByText("Shipping To:");
    const name = getByTestId("username");
    const address1 = getByTestId("address1");
    const address2 = getByTestId("address2");
    expect(shippingHeading).toBeInTheDocument();
    expect(name).toBeInTheDocument();
    expect(address1).toBeInTheDocument();
    expect(address2).toBeInTheDocument();
  });
});
