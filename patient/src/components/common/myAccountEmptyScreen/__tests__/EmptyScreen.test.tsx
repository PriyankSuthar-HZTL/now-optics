import React from "react";
import { render } from "@testing-library/react";
import { EmptyScreen } from "../EmptyScreen";

describe("testing ", () => {
  it("renders the component correctly when actions is required", () => {
    render(<EmptyScreen message="Empty Screen" actions={true} />);
  });

  it("renders the component correctly when actions is not required", () => {
    render(<EmptyScreen message="Empty Screen" actions={false} />);
  });
});
