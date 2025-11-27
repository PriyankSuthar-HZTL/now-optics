import * as React from "react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import AddRelationSuccessModal from "../AddRelationSuccessModal";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { AddRelationSuccessModalProps } from "@/types/Patient.types";

describe("testing", () => {
  const props: AddRelationSuccessModalProps = {
    setAddRelationSuccessModal: jest.fn(),
    setConsentNotChange: jest.fn(),
    setOtpModal: jest.fn(),
    setPatientId: jest.fn(),
    patientData: {
      id: "1",
      FirstName: "test",
      LastName: "test",
      Email: "",
      IsdCode: "",
      PhoneNumber: "",
      Dob: "",
    },
    setAddNewRelationModal: jest.fn(),
  };
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <AddRelationSuccessModal {...props} />
      </SnackBarProvider>
    );
  });
});
