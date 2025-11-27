import React from "react";
import {
  fireEvent,
  render,
  waitFor,
  screen,
  act,
} from "@testing-library/react";
import Brand from "../Brand";
import { GetAllBrandsInGrid } from "../../../../service/brand.service";

import "@testing-library/jest-dom";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/brand.service.ts", () => ({
  GetAllBrandsInGrid: jest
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
              Id: 1,
              Code: "SO",
              Description: "Stanton Optical",
              LogoPath:
                "https://soassets.blob.core.windows.net/assets/email/so_logo_75px_h.png",
              EmailId: "noreply@stantonoptical.com",
              EmailUsername: "noreply@stantonoptical.com",
            },
            {
              Id: 6,
              Code: "FG",
              Description: "Frame",
              LogoPath: "Test",
              EmailId: "test",
              EmailUsername: "test",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 3,
        },
        SuccessMessage: "Store Brand details get successfully",
      },
    }),
  DeleteStore: jest.fn().mockRejectedValue({
    data: { statusCode: 401, message: "Unauthorized" },
  }),
  data: {
    Error: null,
    Result: null,
    SuccessMessage: "Store deleted successfully.",
  },
}));

describe("Brand Setup", () => {
  it("renders component correctly when api fails", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Brand />
        </SnackBarProvider>
      );
    });
  });

  it("render component correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Brand />
        </SnackBarProvider>
      );
    });

    expect(GetAllBrandsInGrid).toHaveBeenCalledTimes(2);

    const tableCellStoreDescription = screen.getAllByTestId(
      "table-cell-description"
    )[0];
    expect(tableCellStoreDescription).toBeInTheDocument();
    expect(tableCellStoreDescription).toHaveTextContent("Stanton Optical");

    const tableCellPoCode = screen.getAllByTestId("table-cell-pos-code")[0];
    expect(tableCellPoCode).toBeInTheDocument();
    expect(tableCellPoCode).toHaveTextContent("SO");

    const tableCellimgurl = screen.getAllByTestId("table-cell-web-logoPath")[0];
    expect(tableCellimgurl).toBeInTheDocument();
    expect(tableCellimgurl).toHaveTextContent(
      "https://soassets.blob.core.windows.net/assets/email/so_logo_75px_h.png"
    );

    const tableCellCompanyType = screen.getAllByTestId(
      "table-cell-company-email"
    )[0];
    expect(tableCellCompanyType).toBeInTheDocument();
    expect(tableCellCompanyType).toHaveTextContent(
      "noreply@stantonoptical.com"
    );
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <Brand />
        </SnackBarProvider>
      );
    });
    const reloadButton = screen.getByTestId(
      "reload-button"
    ) as HTMLButtonElement;
    fireEvent.click(reloadButton);
  });

  it("checks the textfield handle change event", async () => {
    const { getByTestId } = render(<Brand />);
    const setFilterStateValues = jest.fn();
    const filterIconClick = getByTestId("filter-icon-Description");
    fireEvent.click(filterIconClick);
  });

  it("Check View deactivated user in store table", async () => {
    await waitFor(() => {
      render(<Brand />);
    });
    const viewDeactivatedStoresCheckBox = screen.getByTestId(
      "view-deactivated-store-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedStoresCheckBox);
    fireEvent.click(viewDeactivatedStoresCheckBox);
  });

  it("clear filter modal", () => {
    const { getByTestId } = render(<Brand />);
    const filterIconClick = getByTestId("filter-icon-Description");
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

  it("display the modal when add new button is clicked", () => {
    const { getByTestId } = render(<Brand />);
    const addNewButton = getByTestId("add-new-store-modal-open-button");
    act(() => {
      fireEvent.click(addNewButton);
    });
    const element = getByTestId("primary-modal-payinformation");
    expect(element).toBeInTheDocument();
  });

  it("onclick of edit icon display the modal", async () => {
    await waitFor(() => {
      render(<Brand />);
    });
    const editIcon = screen.getAllByTestId("edit-icon")[0];
    fireEvent.click(editIcon);
    const element = screen.getByTestId("primary-modal-payinformation");
    expect(element).toBeInTheDocument();
  });
});
