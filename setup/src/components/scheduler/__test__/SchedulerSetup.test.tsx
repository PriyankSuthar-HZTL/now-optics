import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import SchedulerTab from "../SchedulerSetup";

describe("Scheduler tab panel", () => {
  it("renders without errors", () => {
    render(<SchedulerTab />);
  });

  it("renders tabs correctly", () => {
    render(<SchedulerTab />);

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
  });

  it("should change tab on click", async () => {
    render(<SchedulerTab />);
    const tab1 = screen.getByRole("tab", { name: "Scheduler" });
    const tab2 = screen.getAllByText("Appointment Type")[0];

    expect(tab1.getAttribute("aria-selected")).toBe("true");
    expect(tab2.getAttribute("aria-selected")).toBe("false");

    fireEvent.click(tab2);
    await waitFor(() => {
      expect(tab1.getAttribute("aria-selected")).toBe("false");
      expect(tab2.getAttribute("aria-selected")).toBe("true");
    });
  });
});
