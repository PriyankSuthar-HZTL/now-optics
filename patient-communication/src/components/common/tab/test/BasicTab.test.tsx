import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BasicTabs from "../BasicTab";
import "@testing-library/jest-dom/extend-expect";

describe("BasicTabs", () => {
  const allTabs = [
    {
      index: 0,
      label: "My Account",
      renderComponent: () => <div>Tab 1 Content</div>,
    },
    {
      index: 1,
      label: "Order",
      renderComponent: () => <div>Tab 2 Content</div>,
    },
  ];

  it("renders tabs correctly", () => {
    render(<BasicTabs initialValue={0} allTabs={allTabs} />);

    const tab1 = screen.getByRole("tab", {
      name: /my account/i,
    });
    const tab2 = screen.getByRole("tab", {
      name: /order/i,
    });
    expect(tab1).toBeInTheDocument();
    expect(tab2).toBeInTheDocument();
    expect(screen.getByText("Tab 1 Content")).toBeInTheDocument();
  });

  it("renders the correct tab content when clicked", () => {
    render(<BasicTabs initialValue={0} customStyle={{}} allTabs={allTabs} />);

    const tab2 = screen.getByRole("tab", {
      name: /order/i,
    });
    fireEvent.click(tab2);
    expect(screen.getByText("Tab 2 Content")).toBeInTheDocument();
  });
});
