import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import StoreDistrict from "../StoreDistrict";

import { GetAllStoreDistrictWithGrid, DeleteStoreDistrict, RestoreStoreDistrict } from "../../../../service/storedistrict.service";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/storedistrict.service.ts", () => ({
  GetAllStoreDistrictWithGrid: jest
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
              "DistrictNumber": "1",
              "Description": "DISTRICT 1"
            }
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 1,
        },
        SuccessMessage: "District details get successfully",
      }
    }),
  DeleteStoreDistrict: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "District details removed successfully."
      }
    }),
  RestoreStoreDistrict: jest
  .fn()
  .mockRejectedValue({
    data: { statusCode: 401, message: "Unauthorized" },
  })
  .mockResolvedValue({
    data: {
      Error: null,
      Result: null,
      SuccessMessage: "Store district activated successfully."
    }
  })

}));

describe("Store District", () => {
  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
        </SnackBarProvider>
      );
    })
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
        </SnackBarProvider>
      );
    });

    expect(GetAllStoreDistrictWithGrid).toBeCalledTimes(2);

    const descriptionCell = screen.getAllByTestId("table-cell-store-district-description")[0];
    expect(descriptionCell).toHaveTextContent("DISTRICT 1");

    const codeCell = screen.getAllByTestId("table-cell-store-district-number")[0];
    expect(codeCell).toHaveTextContent("1");
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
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
          <StoreDistrict />
        </SnackBarProvider>
      );
    });

    const filterIcon = screen.getByTestId("filter-icon-description");
    fireEvent.click(filterIcon);
  });

  it('Open delete modal', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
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

  it('Delete Store District', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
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
      expect(DeleteStoreDistrict).toHaveBeenCalledTimes(1);
    })
  });

  it("Check View deactivated districts in store district table", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedStoresDistrictCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedStoresDistrictCheckBox);
    fireEvent.click(viewDeactivatedStoresDistrictCheckBox);
  });

  it("show toggle btn", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedStoresDistrictCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedStoresDistrictCheckBox);

    const toggleBtn = screen.getByTestId("toggle-switch");
    expect(toggleBtn).toBeInTheDocument();

    fireEvent.click(viewDeactivatedStoresDistrictCheckBox);
    expect(toggleBtn).not.toBeInTheDocument();
  });

  it('Restore Store District', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <StoreDistrict />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedStoresDistrictCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedStoresDistrictCheckBox);
    
    const restoreButton = screen.getAllByTestId(
      "toggle-switch"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(restoreButton);
    })
    waitFor(() => {
      const element = screen.getByTestId("delete-modal");
      expect(element).toBeInTheDocument();
      const restoreButton = screen.getByRole("button", { name: /YES/i });
      expect(restoreButton).toBeInTheDocument();
      act(() => {
        fireEvent.click(restoreButton);
      })
      expect(RestoreStoreDistrict).toHaveBeenCalledTimes(1);
    })
  });
});