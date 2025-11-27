import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { MobileOtpPropsType } from "@/types/common.types";
import MobileOtp from "../MobileOtpModal";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("testing ", () => {
  const props: MobileOtpPropsType = {
    setMobileOtpModal: jest.fn(),
    mobileOtpModal: true,
    setPatientId: jest.fn(),
    patientId: "1",
    rowDataForUnlink: {
      Id: 12,
      RelatedPatientId: 2,
      Name: "lima",
      Relation: "Spouse",
      Date: "2023-05-04T09:47:52.6978458",
      IsdCode: "+91",
      PhoneNumber: "9809876543",
    },
  };

  it("renders the component correctly", () => {
    render(<MobileOtp props={props} />);
  });

  it("calls handleChange when otp is entered in all fields", async () => {
    mockedAxios.post.mockResolvedValue({
      data: {
        Error: null,
        Result: 0,
        SuccessMessage: "OTP has been sent successfully.",
      },
    });
    const { getByTestId, getByRole } = render(<MobileOtp props={props} />);
    const otpField1 = getByTestId("otp-input-1").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField1, { target: { value: "1" } });
    const otpField2 = getByTestId("otp-input-2").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField2, { target: { value: "2" } });
    const otpField3 = getByTestId("otp-input-3").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField3, { target: { value: "3" } });
    const otpField4 = getByTestId("otp-input-4").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField4, { target: { value: "4" } });
    const otpField5 = getByTestId("otp-input-5").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField5, { target: { value: "5" } });
    const otpField6 = getByTestId("otp-input-6").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField6, { target: { value: "6" } });
    const submitButton = getByRole("button", { name: "Verify" });

    fireEvent.click(submitButton);
    await waitFor(() => {
      expect(props.setPatientId).toHaveBeenCalled();
    });
  });

  it("calls handleChange when otp is missing", () => {
    const { getByTestId, getByRole } = render(<MobileOtp props={props} />);
    const otpField1 = getByTestId("otp-input-1").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.keyUp(otpField1, { key: "Enter", code: "Enter" });
    fireEvent.change(otpField1, { target: { value: "1" } });
    const otpField2 = getByTestId("otp-input-2").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField2, { target: { value: "2" } });
    const otpField3 = getByTestId("otp-input-3").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.keyUp(otpField1, { key: "Delete", code: "Delete" });

    fireEvent.change(otpField3, { target: { value: "3" } });
    const otpField4 = getByTestId("otp-input-4").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField4, { target: { value: "" } });
    const otpField5 = getByTestId("otp-input-5").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField5, { target: { value: "" } });
    const otpField6 = getByTestId("otp-input-6").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(otpField6, { target: { value: "6" } });
    const submitButton = getByRole("button", { name: "Verify" });

    fireEvent.click(submitButton);
    waitFor(() => {
      const otpError = getByTestId("otp-error");
      expect(otpError).toBeInTheDocument();
    });
  });

  it("should only allow positive integers up to 1 characters in the input field", () => {
    const { getByTestId } = render(<MobileOtp props={props} />);
    const otpField1 = getByTestId("otp-input-1").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField1, { target: { value: "1" } });
    expect(otpField1.value).toHaveLength(1);

    const otpField2 = getByTestId("otp-input-2").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField2, { target: { value: "1" } });
    expect(otpField2.value).toHaveLength(1);

    const otpField3 = getByTestId("otp-input-3").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField3, { target: { value: "1" } });
    expect(otpField3.value).toHaveLength(1);

    const otpField4 = getByTestId("otp-input-4").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField4, { target: { value: "1" } });
    expect(otpField4.value).toHaveLength(1);

    const otpField5 = getByTestId("otp-input-5").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField5, { target: { value: "1" } });
    expect(otpField5.value).toHaveLength(1);

    const otpField6 = getByTestId("otp-input-6").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(otpField6, { target: { value: "1" } });
    expect(otpField6.value).toHaveLength(1);
  });
});
