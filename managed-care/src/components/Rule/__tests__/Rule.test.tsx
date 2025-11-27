import React from "react";
import { act, render } from "@testing-library/react";
import Rule from "../Rule";

describe("testing ", () => {
  it("renders the component correctly", () => {
    act(() => {
      render(<Rule />);
    });
  });
});
