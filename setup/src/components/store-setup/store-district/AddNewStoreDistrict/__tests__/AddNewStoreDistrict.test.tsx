import React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import AddNewStoreDistrict from "../AddNewStoreDistrict";

import { SaveStoreDistrict } from "../../../../../service/storedistrict.service";
import { SnackBarProvider } from "../../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../service/storedistrict.service.ts", () => ({
  SaveStoreDistrict: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "District details saved successfully"
      }
    }),
  GetStoreDistrictById: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Id: 2,
        DistrictNumber: "2",
        Description: "District 2 updated"
      }
    }),
  UpdateStoreDistrict: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "District details updated successfully"
      }
    })
}));

describe("Add New Store District", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getStoreDistrictData: () => void;
  } = {
    setModalOpen: jest.fn(),
    getStoreDistrictData: jest.fn(),
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getStoreDistrictData: () => void;
    editStoreDistrictId?: Number;
    isStoreDistrictEditMode?: boolean;
  } = {
    setModalOpen: jest.fn(),
    getStoreDistrictData: jest.fn(),
    editStoreDistrictId: 11,
    isStoreDistrictEditMode: true
  }

  it("renders the component correctly when api fail", async () => {
    await render(
      <SnackBarProvider>
        <AddNewStoreDistrict {...props} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly when api success", async () => {
    await render(
      <SnackBarProvider>
        <AddNewStoreDistrict {...props} />
      </SnackBarProvider>
    );
  });

  it("fill all fields of new store district form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewStoreDistrict {...props} />
        </SnackBarProvider>
      );
    });

    const descriptionInput = screen
      .getByTestId("add-new-store-district-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: "test description" } });
    expect(descriptionInput.value).toBe("test description");

    const codeInput = screen
      .getByTestId("add-new-store-district-number-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "abc" } });
    expect(codeInput.value).toBe("abc");

    const submitBtn = screen.getByTestId("add-new-store-district-submit-button") as HTMLButtonElement;
    fireEvent.click(submitBtn);

    expect(SaveStoreDistrict).toBeCalledTimes(1);
  });

  it("fill all fields of add new store district with invalid data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewStoreDistrict {...props} />
        </SnackBarProvider>
      )
    });

    const submitBtn = screen.getByTestId("add-new-store-district-submit-button") as HTMLButtonElement;
    fireEvent.click(submitBtn);
  })

  it("Close add new store district modal", async () => {
    const { getByTestId } = render(<AddNewStoreDistrict {...props} />);

    const closeButton = (await getByTestId(
      "add-new-store-district-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });

  it("renders the component correctly in edit mode when api fail", async () => {
    await render(
      <SnackBarProvider>
        <AddNewStoreDistrict {...editProps} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly in edit mode when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewStoreDistrict {...editProps} />
        </SnackBarProvider>
      );
    });

    const submitButton = screen.getByTestId("add-new-marketing-dma-submit-button") as HTMLButtonElement;

    fireEvent.click(submitButton);

    fireEvent.click(submitButton);
  })

})