import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { AddNewRxPrescriptionModal } from "../AddNewRxPrescriptionModal";
import { eyeglassPrescriptionHeaders } from "@/constants/patientRx.constants";

describe("testing ", () => {
  it("renders the component correctly", () => {
    const { getByText } = render(
      <AddNewRxPrescriptionModal
        showDescription={true}
        viewMode={false}
        prescriptionType="Spectacle"
        uploadImage={true}
        prescriptionHeaders={eyeglassPrescriptionHeaders}
        headingTitle="headingTitle"
        setModalOpen={jest.fn()}
      />
    );
  });
  it("renders the component correctly", () => {
    const { getByText } = render(
      <AddNewRxPrescriptionModal
        showDescription={true}
        viewMode={true}
        prescriptionType="Spectacle"
        uploadImage={false}
        prescriptionHeaders={eyeglassPrescriptionHeaders}
        headingTitle="headingTitle"
        setModalOpen={jest.fn()}
      />
    );
  });

  //TODO : need to fix it when api is integrated
  it("handles submit click", () => {
    const { getByTestId } = render(
      <AddNewRxPrescriptionModal
        showDescription={true}
        viewMode={true}
        prescriptionType="Spectacle"
        uploadImage={false}
        prescriptionHeaders={[{ name: "cylinder", inputType: "select" }]}
        headingTitle="headingTitle"
        setModalOpen={jest.fn()}
      />
    );
    const form = getByTestId("form");
    fireEvent.submit(form);
  });

  it("handles Open popover click", async () => {
    const { getByTestId } = render(
      <AddNewRxPrescriptionModal
        showDescription={true}
        viewMode={true}
        prescriptionType="Spectacle"
        uploadImage={false}
        prescriptionHeaders={[{ name: "cylinder", inputType: "select" }]}
        headingTitle="headingTitle"
        setModalOpen={jest.fn()}
      />
    );
    const button = getByTestId("popover-cylinder");
    fireEvent.click(button);
    await waitFor(() => {
      const popover = screen.getByTestId("popover-cylinder");
      expect(popover).toBeTruthy();
    });
  });
});
