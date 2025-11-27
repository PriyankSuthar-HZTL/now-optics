import React from "react";
import { fireEvent, render } from "@testing-library/react";
import HistoryTableModal from "../HistoryTableModal";

describe("testing", () => {
  it("renders without errors", () => {
    render(<HistoryTableModal setModalOpen={jest.fn()} />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId, getByText } = render(
      <HistoryTableModal setModalOpen={jest.fn()} />
    );
    const column = getByTestId("sort-click-addedOn");
    fireEvent.click(column);
  });
});
