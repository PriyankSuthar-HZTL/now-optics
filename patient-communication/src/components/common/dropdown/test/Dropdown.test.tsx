import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Dropdown from "../Dropdown";

describe("Dropdown", () => {
  const mockChangeHandler = jest.fn();
  const defaultProps = {
    value: "",
    list: [
      { Id: 1, Code: "1", Description: "Option 1" },
      { Id: 2, Code: "2", Description: "Option 2" },
      { Id: 3, Code: "3", Description: "Option 3" },
    ],
    showLabel: true,
    label: "Dropdown",
    handleChange: mockChangeHandler,
    firstItem: "Select",
    error: "",
  };

  it("renders without errors", () => {
    render(<Dropdown {...defaultProps} />);
  });

  it("displays the label correctly", () => {
    const label = "Dropdown";
    const { getByText } = render(<Dropdown {...defaultProps} label={label} />);
    expect(getByText(label)).toBeInTheDocument();
  });

  it("calls the change handler function when selecting an option", () => {
    const { getByRole, getByTestId } = render(<Dropdown {...defaultProps} />);
    const select = getByTestId("Dropdown");

    fireEvent.change(select, { target: { value: "Option 2" } });
    expect(mockChangeHandler).toHaveBeenCalledTimes(1);
  });

  it("renders the first item as selected when value is empty", () => {
    const firstItem = "Select";
    const { getByText } = render(
      <Dropdown {...defaultProps} firstItem={firstItem} />
    );
    expect(getByText(firstItem)).toBeInTheDocument();
  });

  it("displays the label when showLabel prop is true", () => {
    const label = "Dropdown";
    const { getByText } = render(
      <Dropdown {...defaultProps} showLabel={true} label={label} />
    );
    expect(getByText(label)).toBeInTheDocument();
  });

  it("does not display the label when showLabel prop is false", () => {
    const label = "Dropdown";
    const { queryByRole } = render(
      <Dropdown {...defaultProps} showLabel={false} label={label} />
    );
    const labelElement = queryByRole("heading", { name: label });
    expect(labelElement).toBeNull();
  });

  it("shows error message", () => {
    const error = "Error";
    const { getByText } = render(<Dropdown {...defaultProps} error={error} />);
    expect(getByText(error)).toBeInTheDocument();
  });
});
