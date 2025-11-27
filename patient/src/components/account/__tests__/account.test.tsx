import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Account from "../MyAccount";
import "@testing-library/jest-dom";
import { MyAccountOrderHistoryData } from "@/mocks/myAccountOrderHistory.mock";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: "",
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
    };
  },
}));
const mockData = MyAccountOrderHistoryData;

jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(() => Promise.resolve({ authData: { PatientId: "2" } })),
}));
jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountOrderHistory: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: mockData,
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 24,
        },
        SuccessMessage: "",
      },
    })
  ),
  getMyAccountProfilePicture: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: mockData,
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 24,
        },
        SuccessMessage: "",
      },
    })
  ),
  getMyAccountCommunicationPreferences: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            PatientId: 418,
            Email: true,
            Sms: true,
          },
        ],
        SuccessMessage:
          "Patient Communication Preferences Returned Successfully",
      },
    })
  ),
  getMyAccountProfileData: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Id: 418,
          FirstName: "Namrata",
          LastName: "Maurya",
          Dob: "2023-04-20T00:00:00",
          Gender: "F",
          Email: "namrata.maurya2@gmail.com",
          PrimaryPhoneNo: {
            IsdCode: "+91",
            PhoneNumber: "9305378477",
          },
          ZipCode: "22331",
          ShippingAddress: {
            Id: 255,
            AddressLine1: "S.A 1",
            AddressLine2: "next lineqxxs",
            ZipCode: "12345",
            State: "New York",
            Country: "United States",
            City: "Schenectady",
            County: "Schenectady County",
          },
          BillingAddress: {
            Id: 254,
            AddressLine1: "S.A 1",
            AddressLine2: "next lineqxxs",
            ZipCode: "12345",
            State: "New York",
            Country: "United States",
            City: "Schenectady",
            County: "Schenectady County",
          },
          ProfileCompletionPercentage: 100,
          IsPrimaryAccount: true,
          TotalCredit: 0,
        },
        SuccessMessage: "Patient Demographic Information Returned Successfully",
      },
    })
  ),
  getMyAccountRealtionship: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: true,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9717614502",
            },
            Id: 79,
            Name: "Monika Goyal",
            RelationshipTypeId: 3,
            AccountType: "Primary",
            RelatedPatientId: 129,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: false,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9717614502",
            },
            Id: 82,
            Name: "Monika Goyal",
            RelationshipTypeId: 4,
            AccountType: "Secondary",
            RelatedPatientId: 129,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: false,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9717614502",
            },
            Id: 87,
            Name: "Monika Goyal",
            RelationshipTypeId: 3,
            AccountType: "Secondary",
            RelatedPatientId: 129,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: false,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9999999999",
            },
            Id: 102,
            Name: "Kimaya Kadu",
            RelationshipTypeId: 4,
            AccountType: "Primary",
            RelatedPatientId: 9,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: true,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9897986876",
            },
            Id: 103,
            Name: "shahid ali",
            RelationshipTypeId: 3,
            AccountType: "Primary",
            RelatedPatientId: 152,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: false,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9988899888",
            },
            Id: 206,
            Name: "Ayush Singh",
            RelationshipTypeId: 3,
            AccountType: "Primary",
            RelatedPatientId: 550,
          },
          {
            Dob: "0001-01-01T00:00:00",
            IsConsentProvided: true,
            StoreTimeZone: "EASTERN STANDARD TIME",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "7015460285",
            },
            Id: 207,
            Name: "Namrata Maurya",
            RelationshipTypeId: 2,
            AccountType: "Primary",
            RelatedPatientId: 188,
          },
        ],
        SuccessMessage: "Ok object",
      },
    })
  ),
}));

describe("testing ", () => {
  const value = {
    patientId: 418,
    storeId: 1,
    authData: {
      PatientId: 1,
      StoreId: 1,
      FirstName: "Jane",
      LastName: "Smith",
      MobileNumber: "6278192345",
    },
    setPatientId: jest.fn(),
    setStoreId: jest.fn(),
    setAuthData: jest.fn(),
    name: "Namrata",
    setName: jest.fn(),
    isPrimaryAccount: jest.fn(),
    setIsPrimaryAccount: jest.fn(),
    editProfileDetails: true,
  };

  it("renders the component correctly", () => {
    render(
      <MyAccountProvider value={value}>
        <Account selectedMenuItem="MyAccountProfile" />
      </MyAccountProvider>
    );
  });

  it("opens accountProfile component and clicks on order history", async () => {
    const { getByTestId } = render(
      <Account selectedMenuItem="MyAccountProfile" />
    );
  });

  it("opens my account profile edit  form on clicking edit", async () => {
    const { getByTestId } = render(
      <Account selectedMenuItem="MyAccountProfile" />
    );
    const editButton = await waitFor(() =>
      screen.getByTestId("edit-profile-button")
    );
    expect(editButton).toBeInTheDocument();
    fireEvent.click(editButton);
    const editProfile = await waitFor(() => screen.getByTestId("edit-profile"));
    expect(editProfile).toBeInTheDocument();
  });
  it("opens my account address edit  form on clicking edit", async () => {
    const { getByTestId } = render(
      <MyAccountProvider>
        <Account selectedMenuItem="MyAccountProfile" />
      </MyAccountProvider>
    );
    const editButton = await waitFor(() =>
      screen.getByTestId("edit-profile-button")
    );
    expect(editButton).toBeInTheDocument();
    fireEvent.click(editButton);
    const editProfile = await waitFor(() => screen.getByTestId("edit-profile"));
    expect(editProfile).toBeInTheDocument();
  });
});
