import { render, waitFor } from "@testing-library/react";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";
import ClaimHcfaPdfViewer from "./ClaimHcfaPdfViewer";

jest.mock("../../../service/claims.service", () => ({
  GetClaimHcfaPdf: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          FileName: "NO1.pdf",
          FileData: "yy",
        },
        SuccessMessage: "Billing Claim Hcfa pdf Generated Successfully",
      },
    }),
}));

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: {
        claimId: 1,
      },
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

describe("Claims HCFA PDF viewer ", () => {
  const props: {} = {};

  it("claims HCFA PDF viewer render correctly when api fail", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimHcfaPdfViewer {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("claims HCFA PDF viewer render correctly", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimHcfaPdfViewer {...props} />
        </SnackBarProvider>
      )
    );
  });
});
