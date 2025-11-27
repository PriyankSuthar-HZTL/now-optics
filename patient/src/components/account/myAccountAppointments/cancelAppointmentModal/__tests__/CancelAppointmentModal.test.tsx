import React from "react";
import { render } from "@testing-library/react";
import { CancelAppointmentModal } from "../CancelAppointmentModal";
describe("testing ", () => {
  it("renders the component correctly", () => {
    render(
      <CancelAppointmentModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        cancelAppointment={jest.fn()}
      />
    );
  });
  it("closes the modal on cancel button click", () => {
    const setModalOpen = jest.fn();
    const { getByTestId } = render(
      <CancelAppointmentModal
        modalOpen={true}
        setModalOpen={setModalOpen}
        cancelAppointment={jest.fn()}
      />
    );
    const cancelButton = getByTestId("cancel-appointment");
    cancelButton.click();
    expect(setModalOpen).toHaveBeenCalled();
  });

  it("closes the modal on cross button click", () => {
    const setModalOpen = jest.fn();
    const { getByTestId } = render(
      <CancelAppointmentModal
        modalOpen={true}
        setModalOpen={setModalOpen}
        cancelAppointment={jest.fn()}
      />
    );
    const crossButton = getByTestId("close-modal");
    crossButton.click();
    expect(setModalOpen).toHaveBeenCalled();
  });
  it("closes the modal on cross button click", () => {
    const setModalOpen = jest.fn();
    const { getByTestId } = render(
      <CancelAppointmentModal
        modalOpen={true}
        setModalOpen={setModalOpen}
        cancelAppointment={jest.fn()}
      />
    );
    const crossButton = getByTestId("cancel-modal");
    crossButton.click();
  });
});
