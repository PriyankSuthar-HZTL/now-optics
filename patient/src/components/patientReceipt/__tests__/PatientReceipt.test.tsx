import React from "react";
import { fireEvent, render } from "@testing-library/react";
import PatientReceipt from "../PatientReceipt";

describe("testing", () => {
  it("renders without errors", () => {
    render(<PatientReceipt />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId, getByText } = render(<PatientReceipt />);
    const column = getByTestId("sort-click-receiptNumber");
    fireEvent.click(column);
  });
});
