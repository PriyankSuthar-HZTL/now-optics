import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import MyAccountProfile from "../MyAccountProfile";
import { MyAccountPropsDTO } from "@/types/MyAccount.types";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";
import "@testing-library/jest-dom";
import {
  MyAccountProfileRelationshipMock,
  myAccountProfileDataMock,
  myAccountProfilePreferencesMock,
} from "@/mocks/myAccountProfile.mock";
import axios from "axios";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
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
jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(() => Promise.resolve({ authData: { PatientId: "2" } })),
}));

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("MyAccountProfile", () => {
  it("should display my Account profile component", async () => {
    const profileDataMock = myAccountProfileDataMock;
    const preferencesMock = myAccountProfilePreferencesMock;
    const relationshipMock = MyAccountProfileRelationshipMock;
    mockedAxios.all.mockImplementationOnce(() =>
      Promise.resolve([preferencesMock, profileDataMock, relationshipMock])
    );
    const props: MyAccountPropsDTO = {
      editProfile: false,
      setAccountProfileEdit: jest.fn(),
      addressButtonClick: false,
      addressButtonClickHandler: jest.fn(),
      setAccountMenuItem: jest.fn(),
      setName: jest.fn(),
      setIsPrimaryAccount: jest.fn(),
    };

    // Wait for the API requests to resolve
    const { getByTestId, getByText } = await waitFor(() =>
      render(
        <SnackBarProvider>
          <MyAccountProvider
            value={{ authData: { PatientId: "1", StoreId: "1" } }}
          >
            <MyAccountProfile props={props} />
          </MyAccountProvider>
        </SnackBarProvider>
      )
    );
    await waitFor(() => {
      const comp = getByTestId("my-account-profile");
      expect(comp).toBeInTheDocument();
    });
  });

  it("should display the edit profile component", async () => {
    const profileDataMock = myAccountProfileDataMock;
    const preferencesMock = myAccountProfilePreferencesMock;
    const relationshipMock = MyAccountProfileRelationshipMock;
    mockedAxios.all.mockResolvedValueOnce([
      preferencesMock,
      profileDataMock,
      relationshipMock,
    ]);
    const props: MyAccountPropsDTO = {
      editProfile: true,
      setAccountProfileEdit: jest.fn(),
      addressButtonClick: false,
      addressButtonClickHandler: jest.fn(),
      setAccountMenuItem: jest.fn(),
      setName: jest.fn(),
      setIsPrimaryAccount: jest.fn(),
    };
    const { getByTestId, getByText } = await waitFor(() =>
      render(
        <SnackBarProvider>
          <MyAccountProvider
            value={{ authData: { PatientId: "1", StoreId: "1" } }}
          >
            <MyAccountProfile props={props} />
          </MyAccountProvider>
        </SnackBarProvider>
      )
    );
    await waitFor(() => {
      const comp = getByTestId("edit-profile");
      expect(comp).toBeInTheDocument();
    });
  });

  it("should display the address form component", async () => {
    const profileDataMock = myAccountProfileDataMock;
    const preferencesMock = myAccountProfilePreferencesMock;
    const relationshipMock = MyAccountProfileRelationshipMock;
    mockedAxios.all.mockResolvedValueOnce([
      preferencesMock,
      profileDataMock,
      relationshipMock,
    ]);
    const props: MyAccountPropsDTO = {
      editProfile: false,
      setAccountProfileEdit: jest.fn(),
      addressButtonClick: true,
      addressButtonClickHandler: jest.fn(),
      setAccountMenuItem: jest.fn(),
      setName: jest.fn(),
      setIsPrimaryAccount: jest.fn(),
    };
    const { getByTestId, getByText } = render(
      <SnackBarProvider>
        <MyAccountProvider
          value={{ authData: { PatientId: "1", StoreId: "1" } }}
        >
          <MyAccountProfile props={props} />
        </MyAccountProvider>
      </SnackBarProvider>
    );
    await waitFor(() => {
      const comp = getByTestId("address-form");
      expect(comp).toBeInTheDocument();
    });
  });

  it("should set account profile edit to be true", async () => {
    const profileDataMock = myAccountProfileDataMock;
    const preferencesMock = myAccountProfilePreferencesMock;
    const relationshipMock = MyAccountProfileRelationshipMock;
    mockedAxios.all.mockResolvedValueOnce([
      preferencesMock,
      profileDataMock,
      relationshipMock,
    ]);
    const props: MyAccountPropsDTO = {
      editProfile: false,
      setAccountProfileEdit: jest.fn(),
      addressButtonClick: false,
      addressButtonClickHandler: jest.fn(),
      setAccountMenuItem: jest.fn(),
      setName: jest.fn(),
      setIsPrimaryAccount: jest.fn(),
    };
    const { getByTestId, getByText } = render(
      <SnackBarProvider>
        <MyAccountProvider
          value={{ authData: { PatientId: "1", StoreId: "1" } }}
        >
          <MyAccountProfile props={props} />
        </MyAccountProvider>
      </SnackBarProvider>
    );
    await waitFor(() => {
      const comp = getByTestId("edit-profile-button");
      fireEvent.click(comp);
      expect(props.setAccountProfileEdit).toHaveBeenCalledWith(true);
    });
  });

  it("should change switch on onchange", async () => {
    const profileDataMock = myAccountProfileDataMock;
    const preferencesMock = myAccountProfilePreferencesMock;
    const relationshipMock = MyAccountProfileRelationshipMock;
    mockedAxios.all.mockResolvedValueOnce([
      preferencesMock,
      profileDataMock,
      relationshipMock,
    ]);
    const props: MyAccountPropsDTO = {
      editProfile: false,
      setAccountProfileEdit: jest.fn(),
      addressButtonClick: false,
      addressButtonClickHandler: jest.fn(),
      setAccountMenuItem: jest.fn(),
      setName: jest.fn(),
      setIsPrimaryAccount: jest.fn(),
    };
    const comp = render(
      <SnackBarProvider>
        <MyAccountProvider
          value={{ authData: { PatientId: "1", StoreId: "1" } }}
        >
          <MyAccountProfile props={props} />
        </MyAccountProvider>
      </SnackBarProvider>
    );
    const switchInput = screen.getAllByRole("checkbox");

    expect(switchInput[0]).not.toBeChecked();
    expect(switchInput[1]).not.toBeChecked();

    fireEvent.click(switchInput[0]);
    fireEvent.click(switchInput[1]);

    expect(switchInput[0]).toBeChecked();
    expect(switchInput[1]).toBeChecked();
  });
});
