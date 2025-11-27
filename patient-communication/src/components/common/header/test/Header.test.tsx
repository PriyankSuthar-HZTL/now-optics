import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Header from "../Header";

describe("Header", () => {
  it("renders without errors", () => {
    render(<Header title="Test Title" showBorder={true} />);
  });

  it("displays the provided title correctly", () => {
    const title = "Test Title";
    const { getByText } = render(<Header title={title} showBorder={true} />);
    expect(getByText(title)).toBeInTheDocument();
  });
});
