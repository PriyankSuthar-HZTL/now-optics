import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import DistributionCenter from "../DistributionCenter";
import { GetDistributionCenterGrid } from "@/service/distribution.service";
import { DistributionResponseMockDTO } from "@/mocks/distribution-center.mock";
import "@testing-library/jest-dom";
import { act } from "react-dom/test-utils";

jest.mock("../../../service/distribution.service", () => ({
  GetDistributionCenterGrid: jest.fn(),
  DeleteDistributionCenter: jest.fn(),
}));

describe("DistributionCenter", () => {
  test("Render correctly", async () => {
    (GetDistributionCenterGrid as jest.Mock).mockResolvedValue({
      data: { Result: DistributionResponseMockDTO },
    });

    await act(() =>
      render(
        <SnackBarProvider>
          <DistributionCenter />
        </SnackBarProvider>
      )
    );
    const heading = screen.getByTestId("dc-heading");
    expect(GetDistributionCenterGrid).toHaveBeenCalled();
    expect(heading).toBeInTheDocument();
  });

  test("Should reload the distribution data", async () => {
    (GetDistributionCenterGrid as jest.Mock).mockResolvedValue({
      data: { Result: DistributionResponseMockDTO },
    });
    await act(() =>
      render(
        <SnackBarProvider>
          <DistributionCenter />
        </SnackBarProvider>
      )
    );
    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
    expect(GetDistributionCenterGrid).toHaveBeenCalled();
  });

  test("Should failed to display Distribution data", async () => {
    (GetDistributionCenterGrid as jest.Mock).mockRejectedValue({
      error: null,
    });
    await act(() =>
      render(
        <SnackBarProvider>
          <DistributionCenter />
        </SnackBarProvider>
      )
    );
    expect(GetDistributionCenterGrid).toHaveBeenCalled();
  });

  test("should get deleted DC", async () => {
    (GetDistributionCenterGrid as jest.Mock).mockResolvedValue({
      data: { Result: DistributionResponseMockDTO },
    });
    await act(() =>
      render(
        <SnackBarProvider>
          <DistributionCenter />
        </SnackBarProvider>
      )
    );
    const deletedOnlyCheckBox = screen.getByRole("checkbox");
    fireEvent.click(deletedOnlyCheckBox);
    expect(GetDistributionCenterGrid).toHaveBeenCalled();
  });

  test("should display filter popover", async () => {
    (GetDistributionCenterGrid as jest.Mock).mockResolvedValue({
      data: { Result: DistributionResponseMockDTO },
    });
    await act(() =>
      render(
        <SnackBarProvider>
          <DistributionCenter />
        </SnackBarProvider>
      )
    );
    const filterButtons = screen.getAllByTestId("filter-click");
    fireEvent.click(filterButtons[0]);
    await waitFor(() => {
      const tableFilter = screen.queryByTestId("table-filter");
      expect(tableFilter).toBeInTheDocument();
    });
  });
});
