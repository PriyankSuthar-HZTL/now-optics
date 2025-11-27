import React from "react";
import { render, fireEvent } from "@testing-library/react";
import BasicCheckbox from "../BasicCheckbox";
import "@testing-library/jest-dom/extend-expect";

describe("BasicCheckBox", () => {
  const props = {
    label: "label",
    handleChange: jest.fn(),
    setChecked: jest.fn(),
    checked: false,
  };
  it("renders without error", () => {
    const { getByText, getByRole } = render(<BasicCheckbox {...props} />);
    const checkbox = getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(getByText("label")).toBeInTheDocument();
    expect(props.handleChange).toHaveBeenCalled();
  });

  it("sets the checkbox as checked when checked prop is true", () => {
    const { getByRole } = render(<BasicCheckbox {...props} checked={true} />);
    const checkbox = getByRole("checkbox");
    expect(checkbox).toBeChecked();
  });

  it("sets the checkbox as unchecked when checked prop is false", () => {
    const { getByRole } = render(<BasicCheckbox {...props} />);
    const checkbox = getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
  });

  it("applies color and !important rule when color prop is provided", () => {
    const color = "red";
    const { container } = render(<BasicCheckbox {...props} color={"red"} />);
    const checkbox = container.querySelector(
      "input[type='checkbox']"
    ) as HTMLElement;
    expect(checkbox).toHaveStyle(`color: ${color} !important`);
  });
});
