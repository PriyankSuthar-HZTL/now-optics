import React from "react";
import { render, fireEvent } from "@testing-library/react";
import BasicTextArea from "../BasicTextArea";
import "@testing-library/jest-dom/extend-expect";

describe("BasicTextArea", () => {
  const mockHandler = jest.fn();
  const defaultProps = {
    id: "textareaId",
    labelName: "Label",
    placeHolderName: "Placeholder",
    value: "",
    handler: mockHandler,
    type: "text",
    style: {},
    error: undefined,
    required: false,
    row: 4,
  };

  test("renders without errors", () => {
    render(<BasicTextArea {...defaultProps} />);
  });

  test("displays the label correctly", () => {
    const labelName = "Label";
    const { getByText } = render(
      <BasicTextArea {...defaultProps} labelName={labelName} />
    );
    expect(getByText(labelName)).toBeInTheDocument();
  });

  test("calls the handler function when input value changes", () => {
    const { getByRole } = render(<BasicTextArea {...defaultProps} />);
    const textarea = getByRole("textbox");

    fireEvent.change(textarea, { target: { value: "test" } });
    expect(mockHandler).toHaveBeenCalledWith(expect.any(Object));
    const eventArgument = mockHandler.mock.calls[0][0];
    expect(eventArgument.target.value).toBe("test");
  });

  test("applies the provided placeholder correctly", () => {
    const placeholder = "Placeholder";
    const { getByPlaceholderText } = render(
      <BasicTextArea {...defaultProps} placeHolderName={placeholder} />
    );
    expect(getByPlaceholderText(placeholder)).toBeInTheDocument();
  });

  test("applies the provided value correctly", () => {
    const value = "Test Value";
    const { getByDisplayValue } = render(
      <BasicTextArea {...defaultProps} value={value} />
    );
    expect(getByDisplayValue(value)).toBeInTheDocument();
  });

  test("displays the required indicator when required prop is true", () => {
    const { getByTestId } = render(
      <BasicTextArea {...defaultProps} required={true} />
    );
    const requiredIndicator = getByTestId("req");
    expect(requiredIndicator).toBeInTheDocument();
  });
});
