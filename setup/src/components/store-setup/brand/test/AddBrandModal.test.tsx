import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddBrandModal from "../AddBrandModal";

describe("AddBrandModal", () => {
  it("renders correctly", () => {
    render(<AddBrandModal Id={0} handleClose={() => {}} />);
    expect(screen.getByText("Add New Modal")).toBeInTheDocument();
    expect(screen.getAllByTestId(/^input-/i)).toHaveLength(8);
    expect(screen.getByTestId("save-btn")).toBeInTheDocument();
  });

  it("handles form input changes", () => {
    const handleCloseMock = jest.fn();
    render(<AddBrandModal Id={0} handleClose={handleCloseMock} />);
    const descriptionInput = screen.getByTestId(
      "input-description"
    ) as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "Test Description" },
    });
    expect(descriptionInput.value).toBe("Test Description");
  });

  it("calls handleClose when close button is clicked", () => {
    const handleCloseMock = jest.fn();
    render(<AddBrandModal Id={0} handleClose={handleCloseMock} />);
    const closeButton = screen.getByTestId("add-new-rule-modal-close-button");
    fireEvent.click(closeButton);
    expect(handleCloseMock).toHaveBeenCalled();
  });

  it("calls the handleSave function when save button is clicked", () => {
    render(<AddBrandModal Id={0} handleClose={() => {}} />);
    const saveButton = screen.getByTestId("save-btn");
    fireEvent.click(saveButton);
  });

  it("calls the handleUpdate function when update button is clicked", () => {
    render(<AddBrandModal Id={1} handleClose={() => {}} />);
    const saveButton = screen.getByTestId("update-btn");
    fireEvent.click(saveButton);
  });
});
