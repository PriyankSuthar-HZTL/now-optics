import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import MyAccountProfileEdit from "../myAccountProfileEdit";
import { MyAccountProfileDataDTO } from "@/types/MyAccount.types";
import "@testing-library/jest-dom";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";


jest.mock("@/service/myAccountProfile.service", () => ({
  updateMyAccountProfile: jest.fn(() =>
    Promise.resolve({
      data: {
        Result: {
          PatientId: 418,
          IsEmailOtpGenerated: false,
          IsPhoneOtpGenerated: true,
        },
      },
    })
  ),
  myAccountVerifyOTP: jest.fn(() =>
    Promise.resolve({
      data: {
        Result: {
          PatientId: 418,
          IsEmailOtpGenerated: false,
          IsPhoneOtpGenerated: true,
        },
        Message: "success",
      },
    })
  ),
  myAccountResendOTP: jest.fn(() =>
    Promise.resolve({
      data: {
        Result: {
          PatientId: 418,
          IsEmailOtpGenerated: false,
          IsPhoneOtpGenerated: true,
        },
        Message: "success",
      },
    })
  ),
}));
describe("testing ", () => {
  it("renders the component correctly", () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata",
      lastName: "Maurya",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2@gmail.com",
      dob: "2023-07-14",
      zipCode: "12210",
      profileCompletion: 0,
      secondaryPhoneNumber: "+91 7015460285",
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const form = getByTestId("form");
    expect(form).toBeInTheDocument();
  });

  it("submits the data and opens the otpmodal if there is change in phone", async () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata",
      lastName: "Maurya",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2@gmail.com",
      dob: "2023-07-14",
      zipCode: "12210",
      profileCompletion: 0,
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const btn = getByTestId("submit-btn");
    fireEvent.click(btn);
    await waitFor(() => {
      const otpModal = getByTestId("otp-phone-email");
      expect(otpModal).toBeInTheDocument();
    });
  });

  it("submits the data and opens the otpmodal if there is change in phone", async () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata",
      lastName: "Maurya",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2@gmail.com",
      dob: "2023-07-14",
      zipCode: "12210",
      profileCompletion: 0,
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const btn = getByTestId("submit-btn");
    fireEvent.click(btn);
    await waitFor(() => {
      const otpModal = getByTestId("otp-phone-email");
      expect(otpModal).toBeInTheDocument();
    });
  });

  it("enters the otp and verifies it and also resend otp if resend otp link is clicked", async () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata",
      lastName: "Maurya",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2@gmail.com",
      dob: "2023-07-14",
      zipCode: "12210",
      profileCompletion: 0,
      secondaryPhoneNumber: "+91 7015460285",
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const btn = getByTestId("submit-btn");
    fireEvent.click(btn);
    await waitFor(() => {
      const otpModal = getByTestId("otp-phone-email");
      expect(otpModal).toBeInTheDocument();
      const otp1 = screen.getByTestId("phone-otp-input-1") as HTMLInputElement;
      const otp2 = screen.getByTestId("phone-otp-input-2") as HTMLInputElement;
      const otp3 = getByTestId("phone-otp-input-3") as HTMLInputElement;
      const otp4 = getByTestId("phone-otp-input-4") as HTMLInputElement;
      const otp5 = getByTestId("phone-otp-input-5") as HTMLInputElement;
      const otp6 = getByTestId("phone-otp-input-6") as HTMLInputElement;
      fireEvent.change(otp1, { target: { value: "1" } });
      fireEvent.change(otp2, { target: { value: "2" } });
      fireEvent.change(otp3, { target: { value: "3" } });
      fireEvent.change(otp4, { target: { value: "4" } });
      fireEvent.change(otp5, { target: { value: "5" } });
      fireEvent.change(otp6, { target: { value: "6" } });
      const verifyBtn = getByTestId("verify-btn");
      fireEvent.click(verifyBtn);
      waitFor(() => {
        const snackbar = getByTestId("snackbar-comp");
        expect(snackbar).toBeInTheDocument();
      });
      const resendOtp = getByTestId("resend-otp");
      fireEvent.click(resendOtp);
      waitFor(() => {
        const snackbar = getByTestId("snackbar-comp");
        expect(snackbar).toBeInTheDocument();
      });
    });
  });

  it("renders secondary phone number input if add phone number is clicked", () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata",
      lastName: "Maurya",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2@gmail.com",
      dob: "2023-07-14",
      zipCode: "12210",
      profileCompletion: 0,
      secondaryPhoneNumber: "+91 7015460285",
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const addPhoneNumber = getByTestId("add-phone-number");
    fireEvent.click(addPhoneNumber);
    const secondaryPhoneNumber = getByTestId("secondary-phone-number");
    expect(secondaryPhoneNumber).toBeInTheDocument();
  });

  it("does not submit when there is error in the form", async () => {
    const profileData: MyAccountProfileDataDTO = {
      firstName: "Namrata...",
      lastName: "Maurya///",
      phoneNumber: "+91 7015460285",
      gender: "F",
      email: "namrata.maurya2gmail.com",
      dob: "2023-07-14",
      zipCode: "1221",
      profileCompletion: 0,
    };
    const { getByTestId } = render(
      <SnackBarProvider>
        <MyAccountProfileEdit
          profileData={profileData}
          patientId={"2"}
          storeId={"1"}
          editProfile={true}
          setEditProfile={jest.fn()}
        />
      </SnackBarProvider>
    );
    const btn = getByTestId("submit-btn");
    fireEvent.click(btn);
  });
});
