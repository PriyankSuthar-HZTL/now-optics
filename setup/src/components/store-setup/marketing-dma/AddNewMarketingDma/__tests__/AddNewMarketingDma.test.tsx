import React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import AddNewMarketingDma from "../AddNewMarketingDma";

import { SaveMarketingDma } from "../../../../../service/marketingdma.service";
import { SnackBarProvider } from "../../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../service/marketingdma.service.ts", () => ({
  SaveMarketingDma: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "Marketing Dma details added successfully"
      }
    }),
  GetMarketingDmaById: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Id: 11,
        Description: "test description",
        Code: "abc"
      }
    }),
  UpdateMarketingDma: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "Marketing Dma details updated successfully"
      }
    })
}));

describe("Add New Marketing Dma", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getMarketingDmaData: () => void;
  } = {
    setModalOpen: jest.fn(),
    getMarketingDmaData: jest.fn(),
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getMarketingDmaData: () => void;
    editMarketingDmaId?: Number;
    isMarketingDmaEditMode?: boolean;
  } = {
    setModalOpen: jest.fn(),
    getMarketingDmaData: jest.fn(),
    editMarketingDmaId: 11,
    isMarketingDmaEditMode: true
  }

  it("renders the component correctly when api fail", async () => {
    await render(
      <SnackBarProvider>
        <AddNewMarketingDma {...props} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly when api success", async () => {
    await render(
      <SnackBarProvider>
        <AddNewMarketingDma {...props} />
      </SnackBarProvider>
    );
  });

  it("fill all fields of new marketing dma form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewMarketingDma {...props} />
        </SnackBarProvider>
      );
    });

    const descriptionInput = screen
      .getByTestId("add-new-marketing-dma-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: "test description" } });
    expect(descriptionInput.value).toBe("test description");

    const codeInput = screen
      .getByTestId("add-new-marketing-dma-code-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "abc" } });
    expect(codeInput.value).toBe("abc");

    const submitBtn = screen.getByTestId("add-new-marketing-dma-submit-button") as HTMLButtonElement;
    fireEvent.click(submitBtn);

    expect(SaveMarketingDma).toBeCalledTimes(1);
  });

  it("fill all fields of add new marketing dma with invalid data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewMarketingDma {...props} />
        </SnackBarProvider>
      )
    });

    const submitBtn = screen.getByTestId("add-new-marketing-dma-submit-button") as HTMLButtonElement;
    fireEvent.click(submitBtn);
  })

  it("Close add new marketing dma modal", async () => {
    const { getByTestId } = render(<AddNewMarketingDma {...props} />);

    const closeButton = (await getByTestId(
      "add-new-marketing-dma-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });

  it("renders the component correctly in edit mode when api fail", async () => {
    await render(
      <SnackBarProvider>
        <AddNewMarketingDma {...editProps} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly in edit mode when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewMarketingDma {...editProps} />
        </SnackBarProvider>
      );
    });

    const submitButton = screen.getByTestId("add-new-marketing-dma-submit-button") as HTMLButtonElement;

    fireEvent.click(submitButton);

    fireEvent.click(submitButton);
  })

})