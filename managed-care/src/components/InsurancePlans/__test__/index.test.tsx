import React from "react";
import { render } from "@testing-library/react";
import InsurancePlansPage from "..";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: {
        carrierId: 1,
      },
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

describe("Insurance plans inedx page ", () => {
  it("renders the component correctly", () => {
    render(<InsurancePlansPage />);
  });
});
