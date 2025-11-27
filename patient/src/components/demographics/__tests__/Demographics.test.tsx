import { render, waitFor } from "@testing-library/react";
import Demographics, { getPatientInformation } from "..";

jest.mock("@/service/demographics.service", () => ({
  getPatient: jest.fn().mockResolvedValue({
    Error: null,
    Result: {
      Id: 51,
      FirstName: "shubham",
      LastName: "kumar",
      Dob: "1998-04-16T00:00:00",
      GenderCode: null,
      Email: "skumar@test.com",
      IsEmailVerified: true,
      IsEmailValid: false,
      PrimaryPhoneNo: {
        IsdCode: "+91",
        PhoneNumber: "9944557755",
      },
      IsPhoneVerified: false,
      SecondaryPhoneNo: null,
      PreferredLanguageCode: "en-US",
      ShippingAddress: null,
      BillingAddress: null,
    },
    SuccessMessage: "Patient Demographic Information Returned Successfully",
  }),
  savePatientInformation: jest.fn().mockResolvedValue({ status: 200 }),
  savePatientAddress: jest.fn().mockResolvedValue({ status: 200 }),
}));

const PATIENT_ID = "2";

describe("Demographics", () => {
  it("renders Demographics", () => {
    render(<Demographics patientId={PATIENT_ID} />);
  });

  it("getPatientInformation", () => {
    const setPatient = jest.fn();
    const showSnackBar = jest.fn();
    getPatientInformation(PATIENT_ID, setPatient, showSnackBar);

    waitFor(() => {
      expect(setPatient).toHaveBeenCalled();
    });
  });
});
