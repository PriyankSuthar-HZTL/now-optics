import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import CustomTabs from "../CustomTabs";

describe("custome tab ", () => {
  it("renders the component correctly", () => {
    render(
      <CustomTabs
        tabsData={[
          { label: "tab1", content: <div>tab1 data</div> },
          { label: "tab2", content: <div>tab2 data</div> },
        ]}
      />
    );
  });

  it("Check tab change", async () => {
    render(
      <CustomTabs
        tabsData={[
          { label: "tab1", content: <div>tab1 data</div> },
          { label: "tab2", content: <div>tab2 data</div> },
        ]}
      />
    );

    const tab1Button = screen.getByTestId("tab-tab1");
    const tab2Button = screen.getByTestId("tab-tab2");

    fireEvent.click(tab2Button);
    fireEvent.click(tab1Button);
  });
});
