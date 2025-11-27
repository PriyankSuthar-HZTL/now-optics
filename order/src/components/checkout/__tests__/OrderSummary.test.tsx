import React from "react";
import { render, fireEvent } from "@testing-library/react";
import OrderSummary from "../orderSummary/OrderSummary";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import "@testing-library/jest-dom/extend-expect";

describe("OrderSummary Component", () => {
  it("renders correctly with initial state", () => {
    const { getByText, getByRole } = render(
      <OrderSummary userType={USER_TYPE.PATIENT} handlePayment={() => {}} />
    );

    // Test for the presence of certain elements with their text content
    expect(getByText("Order Summary")).toBeInTheDocument();
    expect(getByText("Subtotal:")).toBeInTheDocument();
    expect(getByText("Total:")).toBeInTheDocument();

    // Test for the presence of certain buttons
    expect(getByText("Process")).toBeInTheDocument();

    // Test for the presence of the consent checkbox
    const consentCheckbox = getByRole("checkbox");
    expect(consentCheckbox).toBeInTheDocument();
    expect(consentCheckbox).not.toBeChecked();
  });

  it("toggles consent checkbox when clicked", () => {
    const { getByRole } = render(
      <OrderSummary userType={USER_TYPE.PATIENT} handlePayment={() => {}} />
    );

    const consentCheckbox = getByRole("checkbox");
    fireEvent.click(consentCheckbox);

    expect(consentCheckbox).toBeChecked();
  });

  it("calls handlePayment function when 'Process' button is clicked", () => {
    const handlePaymentMock = jest.fn();
    const { getByText } = render(
      <OrderSummary
        userType={USER_TYPE.PATIENT}
        handlePayment={handlePaymentMock}
      />
    );

    const processButton = getByText("Process");
    fireEvent.click(processButton);

    expect(handlePaymentMock).toHaveBeenCalled();
  });

  it("renders the associate view", () => {
    render(
      <OrderSummary userType={USER_TYPE.ASSOCIATE} handlePayment={() => {}} />
    );
  });
});
