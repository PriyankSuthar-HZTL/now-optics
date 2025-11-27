import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import AddNewCptCodeAndProductType from "../AddNewCptCodeAndProductType";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/cptCode.service.ts", () => ({
  SaveCPTCode: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "cpt code saved successfully.",
      },
    }),
  UpdateCPTCode: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "cpt code updated successfully.",
      },
    }),
  GetCptCodeById: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Id: 7,
          CptCode: "cpt 41",
          ProductType: {
            Id: 37,
            Code: "CL",
            Description: "Contact Lens",
          },
        },
        SuccessMessage: "CPT Code Fetched Successfully",
      },
    }),
}));

jest.mock("../../../../service/inventory.service.ts", () => ({
  GetProductTypeSelectOptions: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 37,
            Code: "CL",
            Description: "Contact Lens",
          },
          {
            Id: 38,
            Code: "FR",
            Description: "Frames",
          },
          {
            Id: 39,
            Code: "EX",
            Description: "Exam",
          },
        ],
        SuccessMessage: "Product Type Fetched Successfully",
      },
    }),
}));

describe("Add edit CptCodeAndProductType", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  } = {
    setModalOpen: jest.fn(),
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    isInEditMode?: boolean;
    editCptCodeId?: number;
  } = {
    setModalOpen: jest.fn(),
    isInEditMode: true,
    editCptCodeId: 1,
  };

  it("Add new CPT code and product type form should render when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("Add new CPT code and product type form should render", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("Insert data in all fields of add new CPT code and product type form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...props} />
        </SnackBarProvider>
      );
    });

    const cptCodeInput = screen
      .getByTestId("add-new-cpt-code-and-product-type-cpt-code-input")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(cptCodeInput, { target: { value: "cpt 1" } });
    expect(cptCodeInput.value).toBe("cpt 1");

    const submitButton = screen.getByTestId(
      "add-new-cpt-code-and-product-type-add-button"
    );

    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });

  it("check invalid data empty string and exceeding max length 200 character for cpt code and submit", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...props} />
        </SnackBarProvider>
      );
    });

    const cptCodeInput = screen
      .getByTestId("add-new-cpt-code-and-product-type-cpt-code-input")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(cptCodeInput, { target: { value: "" } });

    const submitButton = screen.getByTestId(
      "add-new-cpt-code-and-product-type-add-button"
    );

    fireEvent.click(submitButton);

    fireEvent.change(cptCodeInput, {
      target: {
        value:
          "uuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhsuuuuuuuuydhhsdsdhshdhs",
      },
    });

    fireEvent.click(submitButton);
  });

  it("close add cpt code and product type form modal", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...props} />
        </SnackBarProvider>
      );
    });
    const closeButton = screen.getByTestId(
      "add-new-cpt-code-and-product-type-modal-close-button"
    );
    fireEvent.click(closeButton);
  });

  it("Edit CPT code and product type form should render when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...editProps} />
        </SnackBarProvider>
      );
    });
  });

  it("Edit CPT code and product type form should render", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...editProps} />
        </SnackBarProvider>
      );
    });
  });

  it("Insert data in all fields of edit CPT code and product type form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCptCodeAndProductType {...editProps} />
        </SnackBarProvider>
      );
    });

    const cptCodeInput = screen
      .getByTestId("add-new-cpt-code-and-product-type-cpt-code-input")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(cptCodeInput, { target: { value: "cpt 1" } });
    expect(cptCodeInput.value).toBe("cpt 1");

    const submitButton = screen.getByTestId(
      "add-new-cpt-code-and-product-type-add-button"
    );

    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });
});
