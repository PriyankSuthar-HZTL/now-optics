import React from "react";
import { render } from "@testing-library/react";
import RepeatOrderModal from "../RepeatOrderModal";
describe("testing ", () => {
  it("renders the component correctly", () => {
    render(
      <RepeatOrderModal
        repeatOrderModal={true}
        setRepeatOrderModal={jest.fn()}
      />
    );
  });

  it("closes the modal on cancel button click", () => {
    const setRepeatOrderModal = jest.fn();
    const { getByTestId } = render(
      <RepeatOrderModal
        repeatOrderModal={true}
        setRepeatOrderModal={setRepeatOrderModal}
      />
    );

    const cancelButton = getByTestId("repeat-order-modal-cancel-button");
    cancelButton.click();
    expect(setRepeatOrderModal).toHaveBeenCalled();
  });

  it("closes the modal on cross button click", () => {
    const setRepeatOrderModal = jest.fn();
    const { getByTestId } = render(
      <RepeatOrderModal
        repeatOrderModal={true}
        setRepeatOrderModal={setRepeatOrderModal}
      />
    );

    const crossButton = getByTestId("repeat-order-modal-close-button");
    crossButton.click();
    expect(setRepeatOrderModal).toHaveBeenCalled();
  });
});
