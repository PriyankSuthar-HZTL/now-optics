import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";

import { PrescriptionPdfModal } from "../PrescriptionPdfModal";

describe("PrescriptionImagePdfModal", () => {
  it("should render the component", () => {
    const { container } = render(<PrescriptionPdfModal />);
    render(<PrescriptionPdfModal />);
  });
});
