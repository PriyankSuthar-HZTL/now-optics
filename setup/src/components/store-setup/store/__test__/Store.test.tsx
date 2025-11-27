import React from "react";
import { fireEvent, render, waitFor, screen, act } from "@testing-library/react";

import Store from "../Store";

import { DeleteStore, GetAllStoresWithGrid } from "../../../../service/store.service";

import '@testing-library/jest-dom';
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/store.service.ts", () => ({
  GetAllStoresWithGrid: jest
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
              AssociatedStoreNumber: null,
              BrandName: "Stanton Optical",
              CompanyType: "C",
              ExamTaxEntityType: null,
              Id: 1,
              LabId: null,
              LabType: null,
              MarketingDma: "AUGSTA",
              MaximumPartialRefundPercentage: null,
              PosDescription: "Stanton Optical - Mishawaka",
              StoreNumber: "0001",
              StoreStatus: "Record Available",
              StoreStatusId: 434,
              StoreType: "R",
              TaxEntityType: "VV",
              WebDescription: "Mishawaka"
            },
            {
              AssociatedStoreNumber: null,
              BrandName: "Stanton Optical",
              CompanyType: "C",
              ExamTaxEntityType: null,
              Id: 6,
              LabId: null,
              LabType: null,
              MarketingDma: null,
              MaximumPartialRefundPercentage: null,
              PosDescription: "Stanton Optical - Michigan",
              StoreNumber: "0002",
              StoreStatus: "Record Available",
              StoreStatusId: 434,
              StoreType: "D",
              TaxEntityType: "VV",
              WebDescription: "Mishawaka"
            },
            {
              AssociatedStoreNumber: null,
              BrandName: "Stanton Optical",
              CompanyType: "F",
              ExamTaxEntityType: null,
              Id: 17,
              LabId: null,
              LabType: null,
              MarketingDma: "AUGSTA",
              MaximumPartialRefundPercentage: null,
              PosDescription: "Test",
              StoreNumber: "7098",
              StoreStatus: "Record Available",
              StoreStatusId: 434,
              StoreType: "R",
              TaxEntityType: "VV",
              WebDescription: "Test Desc"
            },
            {
              AssociatedStoreNumber: null,
              BrandName: "Stanton Optical",
              CompanyType: "C",
              ExamTaxEntityType: null,
              Id: 28,
              LabId: null,
              LabType: null,
              MarketingDma: "AUGSTA",
              MaximumPartialRefundPercentage: null,
              PosDescription: "Test pos Description",
              StoreNumber: "1234",
              StoreStatus: "Record Available",
              StoreStatusId: 434,
              StoreType: "R",
              TaxEntityType: "VV",
              WebDescription: "Test WebDescription"
            },
            {
              AssociatedStoreNumber: null,
              BrandName: "Stanton Optical",
              CompanyType: "C",
              ExamTaxEntityType: null,
              Id: 29,
              LabId: null,
              LabType: null,
              MarketingDma: "AUGSTA",
              MaximumPartialRefundPercentage: null,
              PosDescription: "Test pos Description",
              StoreNumber: "77777",
              StoreStatus: "Record Available",
              StoreStatusId: 434,
              StoreType: "R",
              TaxEntityType: "VV",
              WebDescription: "Test WebDescription"
            }],
          CurrentPage: 1,
          PageCount: 127,
          PageSize: 5,
          RowCount: 634,
        },
        SuccessMessage: "Success",
      }
    }),
  DeleteStore: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "Store deleted successfully.",
      }
    }),
    RestoreStore: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "Store restored successfully."
      }
    })
}));

describe("Store Setup", () => {
  it("renders component correctly when api fails", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
        </SnackBarProvider>
      );
    });
  });

  it("render component correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
        </SnackBarProvider>
      );
    })

    expect(GetAllStoresWithGrid).toHaveBeenCalledTimes(2);

    const tableCellStoreNumber = screen.getAllByTestId("table-cell-store-number")[0];
    expect(tableCellStoreNumber).toBeInTheDocument();
    expect(tableCellStoreNumber).toHaveTextContent("0001");

    const tableCellPosDescription = screen.getAllByTestId("table-cell-pos-description")[0];
    expect(tableCellPosDescription).toBeInTheDocument();
    expect(tableCellPosDescription).toHaveTextContent("Stanton Optical - Mishawaka");

    const tableCellWebDescription = screen.getAllByTestId("table-cell-web-description")[0];
    expect(tableCellWebDescription).toBeInTheDocument();
    expect(tableCellWebDescription).toHaveTextContent("Mishawaka");

    const tableCellCompanyType = screen.getAllByTestId("table-cell-company-type")[0];
    expect(tableCellCompanyType).toBeInTheDocument();
    expect(tableCellCompanyType).toHaveTextContent("C");

    const tableCellTaxEntityType = screen.getAllByTestId("table-cell-tax-entity-type")[0];
    expect(tableCellTaxEntityType).toBeInTheDocument();
    expect(tableCellTaxEntityType).toHaveTextContent("VV");

    const tableCellExamTaxEntityType = screen.getAllByTestId("table-cell-exam-tax-entity-type")[0];
    expect(tableCellExamTaxEntityType).toBeInTheDocument();
    expect(tableCellExamTaxEntityType).toHaveTextContent("");

    const tableCellBrandName = screen.getAllByTestId("table-cell-brand-name")[0];
    expect(tableCellBrandName).toBeInTheDocument();
    expect(tableCellBrandName).toHaveTextContent("Stanton Optical");

    const tableCellLabType = screen.getAllByTestId("table-cell-lab-type")[0];
    expect(tableCellLabType).toBeInTheDocument();
    expect(tableCellLabType).toHaveTextContent('');

    const tableCellMarketingDMA = screen.getAllByTestId("table-cell-marketing-dma")[0];
    expect(tableCellMarketingDMA).toBeInTheDocument();
    expect(tableCellMarketingDMA).toHaveTextContent('');

    const tableCellAssociatedStoreNumber = screen.getAllByTestId("table-cell-associated-store-number")[0];
    expect(tableCellAssociatedStoreNumber).toBeInTheDocument();
    expect(tableCellAssociatedStoreNumber).toHaveTextContent('');

    const tableCellStoreStatus = screen.getAllByTestId("table-cell-store-status")[0];
    expect(tableCellStoreStatus).toBeInTheDocument();
    expect(tableCellStoreStatus).toHaveTextContent("Record Available");

    const tableCellMaximumPartialRefundPercentage = screen.getAllByTestId("table-cell-maximum-partial-refund-percentage")[0];
    expect(tableCellMaximumPartialRefundPercentage).toBeInTheDocument();
    expect(tableCellMaximumPartialRefundPercentage).toHaveTextContent('');
  })

  it("checks the textfield handle change event", async () => {
    const { getByTestId } = render(<Store />);
    const setFilterStateValues = jest.fn();
    const filterIconClick = getByTestId("filter-icon-StoreNumber");
    fireEvent.click(filterIconClick);
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
        </SnackBarProvider>
      );
    });
    const reloadButton = screen.getByTestId(
      "reload-button"
    ) as HTMLButtonElement;
    fireEvent.click(reloadButton);
  });

  it("Check View deactivated user in store table", async () => {
    await waitFor(() => {
      render(
        <Store />
      );
    });
    const viewDeactivatedStoresCheckBox = screen.getByTestId(
      "view-deactivated-store-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedStoresCheckBox);
    fireEvent.click(viewDeactivatedStoresCheckBox);
  });

  it("open add new store modal", () => {
    const { getByTestId } = render(<Store />);
    const addNewStoreModalButton = getByTestId("add-new-store-modal-open-button");
    act(() => {
      fireEvent.click(addNewStoreModalButton);
    })
  })

  it("clear filter modal", () => {
    const { getByTestId } = render(<Store />);
    const filterIconClick = getByTestId("filter-icon-StoreNumber");
    fireEvent.click(filterIconClick);
    waitFor(() => {
      const filterPopover = getByTestId("filter-popover");
      expect(filterPopover).toBeInTheDocument();
    });
    waitFor(() => {
      const clearFilterButton = getByTestId("clear-button");
      fireEvent.click(clearFilterButton);

      const filterText = getByTestId("filter-text");
      expect(filterText).toBeInTheDocument();
      expect(filterText).toHaveTextContent("");
    });
  });

  it('Open delete modal', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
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

  it('Delete store', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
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
      expect(DeleteStore).toHaveBeenCalledTimes(1);
    })
  });

  it('Open store detail setup modal', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Store />
        </SnackBarProvider>
      );
    });
    const storeDetailModalButton = screen.getAllByTestId(
      "store-detail-setup"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(storeDetailModalButton);
    })
    waitFor(() => {
      expect(screen.getByTestId("store-detail-setup-modal")).toBeInTheDocument();
      const element = screen.getByTestId("store-detail-setup-close-modal");
      expect(element).toBeInTheDocument();
      act(() => {
        fireEvent.click(element);
      })
      expect(element).not.toBeInTheDocument();
      expect(screen.getByTestId("store-detail-setup-modal")).not.toBeInTheDocument();
    })
  });
});
