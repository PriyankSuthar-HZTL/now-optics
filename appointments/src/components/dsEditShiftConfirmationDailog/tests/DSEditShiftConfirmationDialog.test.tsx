import { render } from "@testing-library/react";
import DSEditShiftConfirmationDialog from "../DSEditShiftConfirmationDialog";

describe("DSEditShiftConfirmationDialog component test", () => {
  test("DSEditShiftConfirmationDialog test", () => {
    render(
      <DSEditShiftConfirmationDialog
        isBatchEdit={false}
        open={false}
        setOpen={jest.fn()}
        handleEditOptionChange={jest.fn()}
        handleSubmit={jest.fn()}
        saveButtonHandler={jest.fn()}
      />
    );
  });
});
