import React from "react";
import { render } from "@testing-library/react";
import Checkbox from "..";
import { CheckboxMock } from "../../../../mocks/input.mock";

describe("Checkbox", () => {
  it("renders a checkbox", () => {
    render(
      <Checkbox
        {...CheckboxMock}
      />
    );
  });
});
