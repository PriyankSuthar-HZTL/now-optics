import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import StoreTabPanel from "../StoreTabPanel";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

describe("tabPanel", () => {
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <StoreTabPanel />
      </SnackBarProvider>
    );
  });

  it("renders tabs correctly", () => {
    render(
      <SnackBarProvider>
      <StoreTabPanel />
    </SnackBarProvider>
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(5);
  });

  it("should change tab on click", async () => {
    render(
      <SnackBarProvider>
      <StoreTabPanel />
    </SnackBarProvider>
    );
    const tab1 = screen.getByRole('tab', { name: "Store District" });
    const tab2 = screen.getAllByText("Brand")[0];

    expect(tab1.getAttribute("aria-selected")).toBe("false");
    expect(tab2.getAttribute("aria-selected")).toBe("false");
    fireEvent.click(tab2);
    await waitFor(() => {
      expect(tab1.getAttribute("aria-selected")).toBe("false");
      expect(tab2.getAttribute("aria-selected")).toBe("true");
    });
  });
});
