import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import CptCodeAndProductType from "../CptCodeAndProductType";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";
import { GetCptCodeGridData } from "../../../service/cptCode.service";

jest.mock("../../../service/cptCode.service.ts", () => ({
  GetCptCodeGridData: jest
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
              Id: 5,
              CptCode: "CPT-04",
              ProductType: "Frames",
            },
            {
              Id: 1,
              CptCode: "CPT-01",
              ProductType: "Frames",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 5,
          RowCount: 2,
        },
        SuccessMessage: "CPT Code Fetched Successfully",
      },
    }),
}));

describe("CPT code and product type ", () => {
  it("test cpt code and product type render correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });
  });

  it("test cpt code and product type render correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    expect(GetCptCodeGridData).toHaveBeenCalledTimes(2);
  });

  it("test add cpt code and product type modal open button click", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    const addCptCodeAndProductTypeModalOpenButton = screen.getByTestId(
      "add-cpt-code-modal-open-button"
    );
    fireEvent.click(addCptCodeAndProductTypeModalOpenButton);
  });

  it("check refresh button click", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check sort button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    const sortButton = screen.getByTestId("sort-click-CptCode");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("check edit button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    const editButton = screen.getAllByTestId("edit-button")[0];
    fireEvent.click(editButton);
  });

  it("check delete button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <CptCodeAndProductType />
        </SnackBarProvider>
      );
    });

    const deleteButton = screen.getAllByTestId("delete-button")[0];
    fireEvent.click(deleteButton);
  });
});
