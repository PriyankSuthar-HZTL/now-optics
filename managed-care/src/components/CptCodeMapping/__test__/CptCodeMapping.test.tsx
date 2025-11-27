import React from "react";
import { fireEvent, render } from "@testing-library/react";
import CptCodeMapping from "../CptCodeMapping";
import { act } from "react-dom/test-utils";

describe("Cpt code mapping ", () => {
  it("component render", () => {
    render(<CptCodeMapping />);
  });

  it("open add new cpt code mapping modal", () => {
    const { getByTestId } = render(<CptCodeMapping />);
    const addNewCptCodeMappingButton = getByTestId(
      "add-new-cpt-code-mapping-modal-open-button"
    );
    act(() => {
      fireEvent.click(addNewCptCodeMappingButton);
    });
  });
});
