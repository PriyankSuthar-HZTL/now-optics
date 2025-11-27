import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Prescription from "../Prescription";
import "@testing-library/jest-dom/extend-expect";

const cartPrescriptionDataMock = {
  data: { left: "1", right: "2" },
};

describe("Prescription Component", () => {
  it("renders the Prescription component", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
  });

  test("renders the heading text", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const heading = screen.getByTestId("cart-prescription-heading");
    expect(heading).toBeInTheDocument();
  });

  test("opens the popover on clicking the More Info icon", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const moreInfoIcon = screen.getAllByAltText("info");
    fireEvent.click(moreInfoIcon[0]);
    const popoverTitle = screen.getByTestId("popover-title");
    expect(popoverTitle).toBeInTheDocument();
  });

  test("selects an option from the select input", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const selectInput = screen.getAllByTestId("select-input");
    fireEvent.select(selectInput[0], "0.00");
    expect(selectInput[0]).toHaveValue("0.00");
  });

  test("enters a value in the input field", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const inputField = screen.getAllByPlaceholderText("0");
    fireEvent.change(inputField[0], { target: { value: "10" } });
    expect(inputField[0]).toHaveValue(10);
  });

  test("toggles the checkbox", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const checkbox = screen.getByTestId("prism-checkbox");
    fireEvent.click(checkbox);
  });

  it("test if handleMoreInfoClick is getting called", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );
    const moreInfoIcon = screen.getAllByAltText("info");
    fireEvent.click(moreInfoIcon[0]);
    const handleCloseButton = screen.getByTestId("cross-icon");
    fireEvent.click(handleCloseButton);
  });

  it("should update addedData when the select input value changes", () => {
    render(
      <Prescription
        cartPrescriptionData={cartPrescriptionDataMock}
        show={true}
      />
    );

    const rightSelectInput = screen.getAllByTestId(
      "cart-prescription-right-select-tag"
    )[0];

    const leftSelectInput = screen.getAllByTestId("select-input")[0];

    fireEvent.change(rightSelectInput, { target: { value: "newValue" } });
    fireEvent.change(leftSelectInput, { target: { value: "newValue" } });
  });
});
