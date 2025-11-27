import { render, screen, fireEvent } from "@testing-library/react";
import Summary from "../Summary";
import "@testing-library/jest-dom/extend-expect";

describe("Summary component", () => {
  const globalSelectedData = {};
  const handleEdit = jest.fn();

  it("renders the Component", () => {
    render(
      <Summary
        globalSelectedData={globalSelectedData}
        handleEdit={handleEdit}
      />
    );
  });

  it("calls the handleEdit function when the Edit button is clicked", () => {
    render(
      <Summary
        globalSelectedData={globalSelectedData}
        handleEdit={handleEdit}
      />
    );
    const editButton = screen.getAllByTestId(
      "prescription-summary-edit-button"
    )[0];
    fireEvent.click(editButton);
    expect(handleEdit).toHaveBeenCalledWith(0); // Assuming the first Edit button is clicked
  });
});
