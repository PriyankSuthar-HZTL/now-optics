import { SnackBarProvider } from "../../../../../contexts/Snackbar/SnackbarContext";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddRemark from "../AddRemark";

jest.mock("../../../../../service/claims.service.ts", () => ({
  AddClaimStatusTrackingRemark: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          billingClaimStatusTrackingId: 43,
        },
        SuccessMessage: "Billing Claim Remark added successfully",
      },
    }),
}));

describe("Add Remark ", () => {
  const props = {
    setModalOpen: jest.fn(),
    claimId: 1,
    getClaimStatusTrackingGridData: jest.fn(),
  };

  it("test add remark render correctly", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <AddRemark {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("test add remark close modal", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <AddRemark {...props} />
        </SnackBarProvider>
      )
    );

    const closeButton = screen.getByTestId("close-button");

    fireEvent.click(closeButton);
  });

  it("test add remark", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <AddRemark {...props} />
        </SnackBarProvider>
      )
    );

    const remarkInput = screen
      .getByTestId("remark-input")
      .querySelector("textarea") as HTMLTextAreaElement;

    fireEvent.change(remarkInput, { target: { value: "test remark" } });

    const addRemarkButton = screen.getByTestId("save-button");

    fireEvent.click(addRemarkButton);
    fireEvent.click(addRemarkButton);
  });
});
