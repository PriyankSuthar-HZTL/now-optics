import React from "react";
import { render } from "@testing-library/react";
import { OtpVerificationPropsType } from "@/types/MyAccount.types";
import OtpVerificationModal from "../../../../common/verifyOtpModal/OtpVerificationModal";
describe("testing ", () => {
  const props: OtpVerificationPropsType = {
    setIsOtpVerified: jest.fn(),
    setOtpVerificationModal: jest.fn(),
    setProfileUpdateModal: jest.fn(),
    isOtpVerified: false,
    otpVerificationModal: true,
    profileUpdateModal: false,
    email: "abc@xyz.com",
    phoneNumber: "1234567890",
    isEmailUpdate: true,
    isPhoneNumberUpdate: true,
    validateOtpByEmailOrMobile: jest.fn(),
    resendOtpOnEmailOrMobile: jest.fn(),
  };

  it("renders the component correctly", () => {
    render(<OtpVerificationModal props={props} />);
  });
});
