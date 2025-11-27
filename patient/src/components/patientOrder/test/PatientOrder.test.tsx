import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import PatientOrder from "../PatientOrder";
import { act } from "react-dom/test-utils";
import "@testing-library/jest-dom";

describe("PatientOrder", () => {
  it("renders without errors", () => {
    render(<PatientOrder patientId="2" />);
    const reloadIcon = screen.getByTestId("reload-icon");
    expect(reloadIcon).toBeInTheDocument();
  });
  it("clicks the reload button", () => {
    render(<PatientOrder patientId="2" />);
    const reloadIcon = screen.getByTestId("reload-icon");
    fireEvent.click(reloadIcon);
  });
  it("renders the tab", () => {
    render(<PatientOrder patientId="2" />);
    const tab = screen.getByTestId("product-order-container");
    expect(tab).toBeInTheDocument();
  });
  it("renders the order group tab", () => {
    render(<PatientOrder patientId="2" />);
    const productOrdersRadio = screen.getByLabelText("Product Orders");
    const orderGroupRadio = screen.getByLabelText("Order Group");
    act(() => {
      fireEvent.click(orderGroupRadio);
    });
    const orderGroupTab = screen.getByTestId("order-group-container");
    expect(orderGroupTab).toBeInTheDocument();
  });
});
