import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Menu from "../MyAccountMenu";
import "@testing-library/jest-dom";
import { menuItemConstants } from "@/constants/account.constants";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "/myAccount/profile",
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
jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountProfilePicture: jest
    .fn(() =>
      Promise.resolve({
        data: {
          Error: null,
          Result: {
            ContentType: "application/octet-stream",
            FileDownloadName: "11.jpeg",
            FileContents: "",
            LastModified: null,
            EntityTag: null,
            EnableRangeProcessing: false,
          },
          SuccessMessage: "Profile Picture Get successfully",
        },
      })
    )
    .mockResolvedValueOnce({
      data: {
        Error: null,
        Result: {
          ContentType: "application/octet-stream",
          FileDownloadName: "11.jpeg",
          FileContents: "",
          LastModified: null,
          EntityTag: null,
          EnableRangeProcessing: false,
        },
        SuccessMessage: "Profile Picture Get successfully",
      },
    })
    .mockRejectedValueOnce({})
    .mockRejectedValue({
      response: {
        data: {
          Error: {
            Message: "Failed",
          },
        },
      },
    }),
}));

jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(() => Promise.resolve({ authData: { PatientId: "2" } })),
}));

describe("testing ", () => {
  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <MyAccountProvider>
          <SnackBarProvider>
            <Menu
              setMenuItem={jest.fn()}
              menuItem={menuItemConstants.MY_ACCOUNT_PROFILE}
              setAccountProfileEdit={jest.fn()}
              setaddressButtonClick={jest.fn()}
              isPrimaryAccount={true}
              name="Namrata"
              setIsPrimaryAccount={jest.fn()}
              setName={jest.fn()}
            />
          </SnackBarProvider>
        </MyAccountProvider>
      );
    });
  });

  it("expands the Eye Health menu when clicked", async () => {
    await waitFor(() =>
      render(
        <MyAccountProvider>
          <SnackBarProvider>
            <Menu
              setMenuItem={jest.fn()}
              menuItem={menuItemConstants.MY_ACCOUNT_PROFILE}
              setAccountProfileEdit={jest.fn()}
              setaddressButtonClick={jest.fn()}
              isPrimaryAccount={true}
              name="Namrata"
              setIsPrimaryAccount={jest.fn()}
              setName={jest.fn()}
            />
          </SnackBarProvider>
        </MyAccountProvider>
      )
    );
    const expandMoreIcon = screen.getByTestId("expand");
    fireEvent.click(expandMoreIcon);
    await waitFor(() => {
      expect(screen.getByText("Prescription")).toBeInTheDocument();
      expect(screen.getByText("Medical Form")).toBeInTheDocument();
      expect(screen.getByText("After Visit Summary")).toBeInTheDocument();
      expect(screen.getByText("Ask an Eye Doctor")).toBeInTheDocument();
    });
  });

  it("opens dropdown menu, when profile is already there", async () => {
    await waitFor(() =>
      render(
        <MyAccountProvider>
          <SnackBarProvider>
            <Menu
              setMenuItem={jest.fn()}
              menuItem={menuItemConstants.MY_ACCOUNT_PROFILE}
              setAccountProfileEdit={jest.fn()}
              setaddressButtonClick={jest.fn()}
              isPrimaryAccount={true}
              name="Namrata"
              setIsPrimaryAccount={jest.fn()}
              setName={jest.fn()}
            />
          </SnackBarProvider>
        </MyAccountProvider>
      )
    );
    const editIcon = await waitFor(() => {
      return screen.getByTestId("upload-click");
    });
    fireEvent.click(editIcon);
    const menuItem = await waitFor(() => screen.getByTestId("profile-menu"));
    fireEvent.click(menuItem);
    const appointmentMenuItem = await waitFor(() =>
      screen.getByTestId("appointment-menu")
    );
    fireEvent.click(appointmentMenuItem);
  });
});
