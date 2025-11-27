import React from "react";
import { render } from "@testing-library/react";
import PatientTabPanel from "../PatientTabPanel";
import Home from "..";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "/",
      query: "",
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
    };
  },
}));

describe("tabPanel", () => {
  it("renders without errors", () => {
    render(<PatientTabPanel />);
  });

  it("renders without errors Home", () => {
    render(<Home />);
  });
});
