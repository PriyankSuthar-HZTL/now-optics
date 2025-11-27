import { render, screen } from "@testing-library/react";
import PendingReschedule from "../PendingReschedule";
import "@testing-library/jest-dom";

describe("PendingReschedule component testing", () => {
  test("testing PendingReschedule", () => {
    render(<PendingReschedule />);

    const buttonElement = screen.getByTestId("pending-reschedule-button");
    expect(buttonElement).toBeInTheDocument();
  });
});
