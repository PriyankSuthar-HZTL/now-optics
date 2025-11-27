import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ClaimDetails from "../ClaimDetails";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

describe("claim details ", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    claimId: number;
  } = {
    setModalOpen: jest.fn(),
    claimId: 1,
  };

  it("test claim details render correctly", () => {
    render(<ClaimDetails {...props} />);
  });

  it("test claim details modal close", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <ClaimDetails {...props} />
        </SnackBarProvider>
      )
    );
    const closeButton = screen.getByTestId("claim-details-modal-close-button");
    fireEvent.click(closeButton);
  });
});
