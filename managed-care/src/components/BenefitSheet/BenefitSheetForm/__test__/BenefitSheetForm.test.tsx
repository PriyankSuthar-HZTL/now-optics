import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import BenefitSheetForm from "../BenefitSheetForm";

jest.mock("../../../../service/benefitSheet.service.ts", () => ({
  AddBenefitSheet: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "Benefit sheet added successfully.",
      },
    }),
  UpdateBenefitSheet: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "Benefit sheet updated successfully.",
      },
    }),
  GetBenefitSheetById: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Id: 25,
          InsuranceCarrier: {
            Id: 67,
            Code: "QJUWEE",
            Description: "Ccc",
          },
          InsurancePlan: {
            Id: 31,
            Code: "QJUTTETwreds",
            Description: "sdsad",
          },
          SpecialInstructions: "yytytytytyt",
          ModifiedOn: "2023-09-01T07:19:41.224094",
          BillingBenefitSheetDetails: [
            {
              Id: 41,
              Description: "sdsad",
              CopayText: "12",
            },
          ],
        },
        SuccessMessage: "Benefit Sheet Fetched Successfully",
      },
    }),
}));

jest.mock("../../../../service/insuranceCarrier.service.ts", () => ({
  GetInsuranceCarriersDropdownData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "test1",
            Description: "test1",
          },
          {
            Id: 2,
            Code: "test2",
            Description: "test2",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

jest.mock("../../../../service/insurancePlans.service.ts", () => ({
  GetInsurancePlansDropdownData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "test1",
            Description: "test1",
          },
          {
            Id: 2,
            Code: "test2",
            Description: "test2",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

describe("Benefit sheet ", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getBenefitSheetData: () => void;
  } = {
    setModalOpen: jest.fn(),
    getBenefitSheetData: jest.fn(),
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getBenefitSheetData: () => void;
    isEditMode?: boolean;
    editBenefitSheetId?: number;
  } = {
    setModalOpen: jest.fn(),
    getBenefitSheetData: jest.fn(),
    isEditMode: true,
    editBenefitSheetId: 25,
  };

  const copyProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getBenefitSheetData: () => void;
    isCopyMode?: boolean;
    copyBenefitSheetId?: number;
  } = {
    setModalOpen: jest.fn(),
    getBenefitSheetData: jest.fn(),
    isCopyMode: true,
    copyBenefitSheetId: 25,
  };

  it("check component render correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("check component render correctly in edit mode when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...editProps} />
        </SnackBarProvider>
      );
    });
  });

  it("check component render correctly in copy mode when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...copyProps} />
        </SnackBarProvider>
      );
    });
  });

  it("check component render correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("Fill form with correct data and submit", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...props} />
        </SnackBarProvider>
      );
    });

    const specialInstructionsInput = screen
      .getByTestId("special-instructions-input")
      .querySelector("textarea") as HTMLTextAreaElement;
    fireEvent.change(specialInstructionsInput, {
      target: { value: "test" },
    });

    const descriptionInput = screen
      .getAllByTestId("description-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "test" },
    });

    const patientOutofPocketInput = screen
      .getAllByTestId("patient-out-of-pocket-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutofPocketInput, {
      target: { value: "test" },
    });

    const submitButton = screen.getByTestId("benefit-sheet-form-submit-button");
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });

  it("Fill form with correct data and submit in edit mode", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...editProps} />
        </SnackBarProvider>
      );
    });

    const specialInstructionsInput = screen
      .getByTestId("special-instructions-input")
      .querySelector("textarea") as HTMLTextAreaElement;
    fireEvent.change(specialInstructionsInput, {
      target: { value: "test" },
    });

    const descriptionInput = screen
      .getAllByTestId("description-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "test" },
    });

    const patientOutofPocketInput = screen
      .getAllByTestId("patient-out-of-pocket-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutofPocketInput, {
      target: { value: "test" },
    });

    const submitButton = screen.getByTestId("benefit-sheet-form-submit-button");
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });

  it("Fill form with correct data and submit in copy mode", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...copyProps} />
        </SnackBarProvider>
      );
    });

    const specialInstructionsInput = screen
      .getByTestId("special-instructions-input")
      .querySelector("textarea") as HTMLTextAreaElement;
    fireEvent.change(specialInstructionsInput, {
      target: { value: "test" },
    });

    const descriptionInput = screen
      .getAllByTestId("description-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "test" },
    });

    const patientOutofPocketInput = screen
      .getAllByTestId("patient-out-of-pocket-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutofPocketInput, {
      target: { value: "test" },
    });

    const submitButton = screen.getByTestId("benefit-sheet-form-submit-button");
    fireEvent.click(submitButton);
  });

  it("Fill form with invaid data and submit", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...props} />
        </SnackBarProvider>
      );
    });

    const specialInstructionsInput = screen
      .getByTestId("special-instructions-input")
      .querySelector("textarea") as HTMLTextAreaElement;
    fireEvent.change(specialInstructionsInput, {
      target: { value: "" },
    });

    const descriptionInput = screen
      .getAllByTestId("description-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "" },
    });

    const patientOutofPocketInput = screen
      .getAllByTestId("patient-out-of-pocket-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutofPocketInput, {
      target: { value: "" },
    });

    const submitButton = screen.getByTestId("benefit-sheet-form-submit-button");
    fireEvent.click(submitButton);
  });

  it("check close button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetForm {...props} />
        </SnackBarProvider>
      );
    });

    const closeButton = screen.getByTestId("benefit-sheet-form-close-button");
    fireEvent.click(closeButton);
  });

  it("check add and delete benefit sheet details button", () => {
    render(
      <SnackBarProvider>
        <BenefitSheetForm {...props} />
      </SnackBarProvider>
    );
    const addBenefitSheetDetailsButton = screen.getByTestId(
      "add-benefit-sheet-details-button"
    );
    fireEvent.click(addBenefitSheetDetailsButton);

    const descriptionInput = screen
      .getAllByTestId("description-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: { value: "test" },
    });

    const patientOutofPocketInput = screen
      .getAllByTestId("patient-out-of-pocket-input")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutofPocketInput, {
      target: { value: "test" },
    });

    const deleteBenefitSheetDetailsButton = screen.getAllByTestId(
      "delete-benefit-sheet-details-button"
    )[1];
    fireEvent.click(deleteBenefitSheetDetailsButton);
  });
});
