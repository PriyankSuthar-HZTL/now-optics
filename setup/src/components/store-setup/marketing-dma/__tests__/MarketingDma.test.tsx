import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import MarketingDma from "../MarketingDma";

import { GetAllMarketingDmaWithGrid, DeleteMarketingDma } from "../../../../service/marketingdma.service";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/marketingdma.service.ts", () => ({
  GetAllMarketingDmaWithGrid: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              "Id": 1,
              "Code": "AUG",
              "Description": "AUGSTA"
            },
            {
              "Id": 2,
              "Code": "SO",
              "Description": "Stanton Optics"
            },
            {
              "Id": 4,
              "Code": "D365",
              "Description": "Dynamics"
            },
            {
              "Id": 5,
              "Code": "SUB",
              "Description": "testing"
            },
            {
              "Id": 7,
              "Code": "TES",
              "Description": "string"
            },
            {
              "Id": 8,
              "Code": "ZX",
              "Description": "Updated"
            },
            {
              "Id": 9,
              "Code": "FG",
              "Description": "Frame"
            }
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 7,
        },
        SuccessMessage: "Marketing Dma details get successfully",
      }
    }),
  DeleteMarketingDma: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "MarketingDma details removed successfully."
      }
    })
}));

describe("MarketingDma", () => {
  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    })
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    });

    expect(GetAllMarketingDmaWithGrid).toBeCalledTimes(2);

    const descriptionCell = screen.getAllByTestId("table-cell-marketing-dma-description")[0];
    expect(descriptionCell).toHaveTextContent("AUGSTA");

    const codeCell = screen.getAllByTestId("table-cell-marketing-dma-code")[0];
    expect(codeCell).toHaveTextContent("AUG");
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("Check table filter function", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    });

    const filterIcon = screen.getByTestId("filter-icon-code");
    fireEvent.click(filterIcon);
  });

  it('Open delete modal', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    });
    const deleteButton = screen.getAllByTestId(
      "delete-button"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(deleteButton);
    })
    waitFor(() => {
      const element = screen.getByTestId("delete-modal");
      expect(element).toBeInTheDocument();
      const cancelButton = screen.getByRole("button", { name: /CANCEL/i });
      expect(cancelButton).toBeInTheDocument();
      act(() => {
        fireEvent.click(cancelButton);
      })
      expect(element).not.toBeInTheDocument();
    })
  });

  it('Delete Marketing Dma', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <MarketingDma />
        </SnackBarProvider>
      );
    });
    const deleteButton = screen.getAllByTestId(
      "delete-button"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(deleteButton);
    })
    waitFor(() => {
      const element = screen.getByTestId("delete-modal");
      expect(element).toBeInTheDocument();
      const deleteButton = screen.getByRole("button", { name: /YES/i });
      expect(deleteButton).toBeInTheDocument();
      act(() => {
        fireEvent.click(deleteButton);
      })
      expect(DeleteMarketingDma).toHaveBeenCalledTimes(1);

      expect(GetAllMarketingDmaWithGrid).toBeCalledTimes(1);

      const descriptionCell = screen.getAllByTestId("table-cell-marketing-dma-description")[1];
      expect(descriptionCell).not.toHaveTextContent(" Stanton Optics");

      const codeCell = screen.getAllByTestId("table-cell-marketing-dma-code")[1];
      expect(codeCell).toHaveTextContent("SO");
    })
  });
});