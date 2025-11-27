import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";

import { ImagePdfModal } from "../PrescriptionImagePdfModal";

describe("PrescriptionImagePdfModal", () => {
  it("should render the component", () => {
    const { container } = render(<ImagePdfModal />);
    render(<ImagePdfModal />);
  });
});
