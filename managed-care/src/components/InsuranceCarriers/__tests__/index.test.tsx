import { render } from "@testing-library/react";
import InsuranceCarriersPage from "..";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: {},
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

describe("insurence carrier page ", () => {
  it("renders the component correctly", async () => {
    render(<InsuranceCarriersPage />);
  });
});
