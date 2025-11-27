import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ClaimStatusAddRemark from "../ClaimStatusAddRemark";
import { UpdateClaimStatusFormDTO } from "../../../../types/claims.types";
import { SelectOption } from "../../../../types/common.types";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/claims.service.ts", () => ({
  UpdateClaimStatus: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          billingClaimId: 1,
        },
        SuccessMessage: "Billing Claim Status Updated Successfully",
      },
    }),
}));

describe("ClaimStatusAddRemark", () => {
  const props = {
    setModalOpen: jest.fn(),
    formValues: {
      id: 1,
      statusId: {
        value: 4,
        error: false,
        errorMessage: "",
      },
      remark: {
        value: "",
        error: false,
        errorMessage: "",
      },
    } as UpdateClaimStatusFormDTO,
    setFormValues: jest.fn(),
    statusDropdownOptions: [
      {
        Id: 1,
        Code: "Accepted",
        Description: "Accepted",
      },
    ] as SelectOption[],
    getClaimsData: jest.fn(),
  };

  it("render claim status add remark correctly", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimStatusAddRemark {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("check add remark and save", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimStatusAddRemark {...props} />
        </SnackBarProvider>
      )
    );

    const remarkInput = screen
      .getByTestId("remark-input")
      .querySelector("textarea") as HTMLTextAreaElement;

    fireEvent.change(remarkInput, { target: { value: "test" } });

    const saveButton = screen.getByTestId("save-button") as HTMLButtonElement;
    fireEvent.click(saveButton);
    fireEvent.click(saveButton);
  });
  it("check close", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimStatusAddRemark {...props} />
        </SnackBarProvider>
      )
    );

    const closeButton = screen.getByTestId("close-button") as HTMLButtonElement;
    fireEvent.click(closeButton);
  });
});
