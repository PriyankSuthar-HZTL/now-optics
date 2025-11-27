import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Prescription from "../Prescription";
import "@testing-library/jest-dom/extend-expect";

describe("Prescription", () => {
  const handleSubmit = jest.fn();
  const toggle = jest.fn();

  beforeEach(() => {
    render(
      <Prescription
        toggle={toggle}
        isVisible={true}
        handleSubmit={handleSubmit}
      />
    );
  });

  it("renders the preview image", () => {
    const previewImage = screen.getByAltText("preview-image");
    expect(previewImage).toBeInTheDocument();
  });

  it("opens and closes the promo code modal", () => {
    const addPromoCodeButton = screen.getByTestId("add-promocode-button");
    fireEvent.click(addPromoCodeButton);

    let promoCodeModal = screen.getByTestId("prescription-addpromocode-modal");
    expect(promoCodeModal).toBeInTheDocument();

    const closeModalButton = screen.getByTestId("promocode-apply-button");
    fireEvent.click(closeModalButton);
  });

  it("opens promo code modal and click apply button on card", () => {
    const addPromoCodeButton = screen.getByTestId("add-promocode-button");
    fireEvent.click(addPromoCodeButton);

    let promoCodeModal = screen.getByTestId("prescription-addpromocode-modal");
    expect(promoCodeModal).toBeInTheDocument();

    const promocodeModalCardApplyButton = screen.getAllByTestId(
      "prescription-addPromocode-cards-apply"
    )[0];
    fireEvent.click(promocodeModalCardApplyButton);
  });

  it("applies a promo code", () => {
    const addPromoCodeButton = screen.getByTestId("add-promocode-button");
    fireEvent.click(addPromoCodeButton);

    const promoCodeInput = screen.getByTestId("prescription-promocode-input");
    const applyButton = screen.getByTestId("promocode-apply-button");

    fireEvent.change(promoCodeInput, { target: { value: "ABC123" } });
    fireEvent.click(applyButton);
  });

  it("opens and closes the insurance modal", () => {
    const addInsuranceButton = screen.getByTestId(
      "prescription-add-insurance-button"
    );
    fireEvent.click(addInsuranceButton);

    let insuranceModal = screen.getByTestId("prescription-addinsurance-modal");
    expect(insuranceModal).toBeInTheDocument();

    const closeModalButton = screen.getByTestId("addinsurance-cross-icon");
    fireEvent.click(closeModalButton);
  });
});
