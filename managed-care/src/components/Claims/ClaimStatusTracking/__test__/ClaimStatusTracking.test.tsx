import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ClaimStatusTracking from "../ClaimStatusTracking";
import { store } from "@root/host/src/store/store";
import { Provider } from "react-redux";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("@root/host/src/config/permissionConfig", () => ({
  GetPermissionConfig: jest.fn().mockImplementation(() => true),
}));

jest.mock("../../../../service/claims.service.ts", () => ({
  GetClaimStatusTrackingGridData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 5,
              ClaimId: 1,
              Status: "Error",
              CreatedOn: "2023-07-26T13:57:07.806279",
              UpdatedBy: "System User",
              Remark:
                "1076plan1 Prior Authorization Number should be 12 digits.",
            },
            {
              Id: 4,
              ClaimId: 1,
              Status: "Error",
              CreatedOn: "2023-07-26T12:40:58.3183595",
              UpdatedBy: "System User",
              Remark:
                "1076plan1 Prior Authorization Number should be 12 digits.",
            },
          ],
          CurrentPage: 1,
          PageCount: 8,
          PageSize: 5,
          RowCount: 36,
        },
        SuccessMessage: "Billing Claim Status Tracking Fetched Successfully",
      },
    }),
}));

describe("Claim status tracking ", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    claimId: number;
    setClaimStatusTrackingAddRemarkModalView: React.Dispatch<
      React.SetStateAction<boolean>
    >;
  } = {
    setModalOpen: jest.fn(),
    claimId: 1,
    setClaimStatusTrackingAddRemarkModalView: jest.fn(),
  };

  it("test claim status tracking render correctly when api fail", async () => {
    await waitFor(() =>
      render(
        <Provider store={store}>
          <SnackBarProvider>
            <ClaimStatusTracking {...props} />
          </SnackBarProvider>
        </Provider>
      )
    );
  });

  it("test claim status tracking render correctly", async () => {
    await waitFor(() =>
      render(
        <Provider store={store}>
          <SnackBarProvider>
            <ClaimStatusTracking {...props} />
          </SnackBarProvider>
        </Provider>
      )
    );
  });

  it("test claim status tracking close modal", async () => {
    await waitFor(() =>
      render(
        <Provider store={store}>
          <SnackBarProvider>
            <ClaimStatusTracking {...props} />
          </SnackBarProvider>
        </Provider>
      )
    );

    const closeButton = screen.getByTestId(
      "claim-status-tracking-modal-close-button"
    );

    fireEvent.click(closeButton);
  });

  it("test claim status tracking add remark", async () => {
    await waitFor(() =>
      render(
        <Provider store={store}>
          <SnackBarProvider>
            <ClaimStatusTracking {...props} />
          </SnackBarProvider>
        </Provider>
      )
    );

    const addRemarkButton = screen.getByTestId(
      "claims-status-tracking-add-remark-button"
    );

    fireEvent.click(addRemarkButton);
  });

  it("test claim status tracking sort function", async () => {
    await waitFor(() =>
      render(
        <Provider store={store}>
          <SnackBarProvider>
            <ClaimStatusTracking {...props} />
          </SnackBarProvider>
        </Provider>
      )
    );

    const sortIcon = screen.getAllByTestId("sort-icon-Status")[0];
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
  });
});
