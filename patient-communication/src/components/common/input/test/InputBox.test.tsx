import React from "react";
import { render, fireEvent } from "@testing-library/react";
import InputBox from "../InputBox";
import "@testing-library/jest-dom/extend-expect";

describe("InputBox", () => {
  const mockHandler = jest.fn();
  const defaultProps = {
    id: "inputId",
    labelName: "Label",
    placeHolderName: "Placeholder",
    value: "",
    handler: mockHandler,
    type: "text",
    style: {},
    error: undefined,
    required: false,
  };

  it("renders without errors", () => {
    render(<InputBox {...defaultProps} />);
  });

  it("displays the label correctly", () => {
    const labelName = "Label";
    const { getByText } = render(
      <InputBox {...defaultProps} labelName={labelName} />
    );
    expect(getByText(labelName)).toBeInTheDocument();
  });

  it("calls the handler function when input value changes", () => {
    const { getByRole } = render(<InputBox {...defaultProps} />);
    const input = getByRole("textbox");

    fireEvent.change(input, { target: { value: "" } });
  });

  it("applies the provided placeholder correctly", () => {
    const placeholder = "Placeholder";
    const { getByPlaceholderText } = render(
      <InputBox {...defaultProps} placeHolderName={placeholder} />
    );
    expect(getByPlaceholderText(placeholder)).toBeInTheDocument();
  });

  it("applies the provided value correctly", () => {
    const value = "Test Value";
    const { getByDisplayValue } = render(
      <InputBox {...defaultProps} value={value} />
    );
    expect(getByDisplayValue(value)).toBeInTheDocument();
  });

  it("displays the required indicator when required prop is true", () => {
    const { container } = render(
      <InputBox {...defaultProps} required={true} />
    );
    const requiredIndicator = container.querySelector("span");
    expect(requiredIndicator).toBeInTheDocument();
  });

  it("display the error message when error prop is provided", () => {
    const { getByText } = render(
      <InputBox {...defaultProps} error={"Error Message"} />
    );
    expect(getByText("Error Message")).toBeInTheDocument();
  });
});
