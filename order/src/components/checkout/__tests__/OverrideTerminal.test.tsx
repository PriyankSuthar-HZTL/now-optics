import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import OverrideTerminal from "../paymentMethod/overrideTerminal/OverrideTerminal";

test("renders OverrideTerminal component without errors", () => {
  render(<OverrideTerminal />);
});

test("adds a new row when the add button is clicked", () => {
  render(<OverrideTerminal />);
  const addIcon = screen.getByAltText("plus-icon");
  fireEvent.click(addIcon);
  const rows = screen.getAllByTestId("overrideDataRow");
  expect(rows.length).toBe(2);
});

test("updates the payment type input value", () => {
  render(<OverrideTerminal />);
  const paymentTypeInput = screen.getByLabelText("Select") as HTMLInputElement;
  fireEvent.change(paymentTypeInput, { target: { value: "Method1" } });
  expect(paymentTypeInput.value).toBe("Method1");
});

test("updates the amount input value", () => {
  render(<OverrideTerminal />);
  const amountInput = screen.getByPlaceholderText("Amount") as HTMLInputElement;
  fireEvent.change(amountInput, { target: { value: "100" } });
  expect(amountInput.value).toBe("100");
});

test("updates the remark input value", () => {
  render(<OverrideTerminal />);
  const remarkInput = screen.getByPlaceholderText("Remark") as HTMLInputElement;
  fireEvent.change(remarkInput, { target: { value: "Some remark" } });
  expect(remarkInput.value).toBe("Some remark");
});
