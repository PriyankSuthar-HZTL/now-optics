import { fireEvent, render } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddLicense from "../AddLicense";

describe("AddLicense", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    patientClaimId: string;
  } = {
    setModalOpen: jest.fn(),
    patientClaimId: "",
  };

  it("test AddLicense render correctly", () => {
    render(<AddLicense {...props} />);
  });

 

  it("test close AddLicense modal", () => {
    const { getByTestId } = render(<AddLicense {...props} />);
    const closeButton = getByTestId("add-license-modal-close-button");

    fireEvent.click(closeButton);
  });
});
