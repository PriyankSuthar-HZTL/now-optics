import React from "react";
import "@testing-library/jest-dom";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";

import Device from "../Device";

import { GetAllStoreDeviceWithGrid } from "../../../../service/device.service";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";


jest.mock("../../../../service/device.service", () => ({
  GetAllStoreDeviceWithGrid: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 2,
            StoreId: 24,
            SerialNumber: "ABCD213123",
            StoreNumber: "4533",
          },
          {
            Id: 3,
            StoreId: 24,
            SerialNumber: "AASAAA",
            StoreNumber: "4533",
          },
        ],
        CurrentPage: 1,
        PageCount: 1,
        PageSize: 5,
        RowCount: 2,
      },
      SuccessMessage: "Store Devices get successfully.",
    },
  }),
}));

describe("testing ", () => {
  it("renders the component correctly", async () => {
    render(
      <SnackBarProvider>
        <Device />
      </SnackBarProvider>
    );

    await waitFor(() => {
      expect(GetAllStoreDeviceWithGrid).toHaveBeenCalledTimes(1);
    });

    waitFor(() => {
      const tableCellCode = screen.getAllByTestId("table-cell-storeNumber")[0];
      expect(tableCellCode).toBeInTheDocument();
      expect(tableCellCode).toHaveTextContent("4533");
    });

    waitFor(() => {
      const tableCellCode = screen.getAllByTestId("table-cell-serialNumber")[0];
      expect(tableCellCode).toBeInTheDocument();
      expect(tableCellCode).toHaveTextContent("ABCD213123");
    });
  });

  it("Edit device modal open", async () => {
    render(<Device />);

    waitFor(() => {
      const openButton = screen.getByTestId(
        "edit-icon-ABCD213123"
      ) as HTMLButtonElement;
      fireEvent.click(openButton)
    });

    waitFor(() => {
      const editModal = screen.getByTestId("edit-device-modal");
      expect(editModal).toBeInTheDocument();
    });
  });

  it("renders data without errors", async () => {
    const { getByTestId } = render(<Device />);
    waitFor(() => {
      const storeNumberColumn = getByTestId('table-cell-storeNumber-4533')
      expect(storeNumberColumn).toBeInTheDocument()
      const serialNumberColumn = getByTestId('table-cell-serialNumber-ABCD213123')
      expect(serialNumberColumn).toBeInTheDocument()
    });
  });

  it("opens filter popover when filter icon is clicked", async () => {
    const { getAllByTestId } = render(<Device />);
    const filterIconClick = getAllByTestId("filter-icon-Category")[0];
    fireEvent.click(filterIconClick);
    waitFor(() => {
      const filterPopover = getAllByTestId("filter-popover")[0];
      expect(filterPopover).toBeInTheDocument();
    });
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <Device />
      );
    });
    const reloadButton = screen.getByTestId(
      "reload-button"
    ) as HTMLButtonElement;
    fireEvent.click(reloadButton);
  });
});
