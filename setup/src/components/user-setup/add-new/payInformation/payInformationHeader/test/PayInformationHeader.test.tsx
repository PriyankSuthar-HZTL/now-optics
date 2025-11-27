import React from "react";
import { render, screen } from "@testing-library/react";
import PayInformationHeader from "../PayInformationHeader";
import '@testing-library/jest-dom';

describe("PayInformationHeader", () => {
  it("renders the header correctly", () => {
    const header = [
      { label: "PRT", description: "Pay Rate Type" },
      { label: "BRP Exam", description: "Bonus Rate Per Exam" },
      { label: "BEL", description: "Bonus" },
      { label: "MEAR", description: "MRS Exam Audit Rate" },
      { label: "MERWA", description: "MRS Exam Rate When Audited" },
      { label: "CLEPR", description: "Contact Lens Exam Pay Rate" },
    ];
    render(<PayInformationHeader header={header} />);
    const component = screen.getByTestId("pay-information-header");
    const headerGrid = screen.getAllByTestId("header-grid");

    expect(component).toBeInTheDocument();
    expect(headerGrid).toHaveLength(6);
  });
});
