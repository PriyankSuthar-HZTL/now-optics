import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import PaymentMethod from "../paymentMethod/PaymentMethod";
import { USER_TYPE as userTypeConstants } from "@root/host/src/constants/common.constants";
import "@testing-library/jest-dom/extend-expect";

test("renders PaymentMethod component without errors", () => {
  render(<PaymentMethod userType={userTypeConstants.ASSOCIATE} />);
});

test("toggles credit amount checkbox", () => {
  render(<PaymentMethod userType={userTypeConstants.ASSOCIATE} />);
  const creditAmountCheckbox = screen.getByLabelText(
    "Credit Amount"
  ) as HTMLInputElement;
  fireEvent.click(creditAmountCheckbox);
  expect(creditAmountCheckbox.checked).toBe(true);
});

test("updates credit input value", () => {
  render(<PaymentMethod userType={userTypeConstants.ASSOCIATE} />);
  const checkbox = screen.getByTestId("toggle-credit-amount");
  fireEvent.click(checkbox);
  const creditInput = screen
    .getByTestId("credit-amount-input")
    .querySelector("input") as HTMLInputElement;
  fireEvent.change(creditInput, { target: { value: "100" } });
  expect(creditInput.value).toBe("$100");
});

test("changes associate payment type", () => {
  render(<PaymentMethod userType={userTypeConstants.ASSOCIATE} />);
  const collectBalanceRadio = screen.getByLabelText(
    "Collect balance"
  ) as HTMLInputElement;
  fireEvent.click(collectBalanceRadio);
  expect(collectBalanceRadio.checked).toBe(true);
});

test("renders OverrideTerminal component when associate payment type is 'Override Terminal'", () => {
  render(<PaymentMethod userType={userTypeConstants.ASSOCIATE} />);
  const overrideTerminalRadio = screen.getByTestId("Override-Terminal-radio");
  fireEvent.click(overrideTerminalRadio);
  const overrideTerminalComponent = screen.getByTestId(
    "overrideTerminalContainer"
  );
  expect(overrideTerminalComponent).toBeInTheDocument();
});

test("test patient view", () => {
  render(<PaymentMethod userType={userTypeConstants.PATIENT} />);
});
