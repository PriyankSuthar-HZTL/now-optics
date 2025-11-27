import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ClaimDetailsTable from "../ClaimDetailsTable";
import { SnackBarProvider } from "../../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../service/claims.service.ts", () => ({
  GetClaimDetailsGridData: jest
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
              Id: 9,
              BillingClaimId: 1,
              ProductCode: "LP",
              CptCode: "CPT-01",
              M1: "Active",
              M2: "Active",
              M3: "Active",
              OrderAmount: 50.0,
              Copay: 0.0,
              InsuranceBalance: 50.0,
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 5,
          RowCount: 1,
        },
        SuccessMessage: "Billing Claim Details Fetched Successfully",
      },
    }),
}));

describe("Claim Details Table ", () => {
  const props: {
    claimId: number;
  } = {
    claimId: 1,
  };

  it("test claim details table render correctly when api fail", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimDetailsTable {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("test claim details table render correctly when api success ", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimDetailsTable {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("check sort operation", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimDetailsTable {...props} />
        </SnackBarProvider>
      )
    );

    const sortIcon = screen.getAllByTestId("sort-icon-CptCode")[0];
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
  });
});
