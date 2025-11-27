import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import RuleTypeModal from "../RuleTypeModal";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/ruleType.service.ts", () => ({
  AddRuleType: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "rule type added successfully.",
      },
    }),
  UpdateRuleType: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "rule type updated successfully.",
      },
    }),
  GetRuleTypeById: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Id: 9,
          Name: "test 1",
          EyeExamRenderingNpi: {
            Id: 150,
            Code: "TaxEntityVPH",
            Description: "TaxEntityVPH",
          },
          EyeExamTax: {
            Id: 149,
            Code: "StoreLocation",
            Description: "StoreLocation",
          },
          EyeExamBillingNpi: {
            Id: 148,
            Code: "StoreTaxEntity",
            Description: "StoreTaxEntity",
          },
          MaterialRenderingNpi: {
            Id: 148,
            Code: "StoreTaxEntity",
            Description: "StoreTaxEntity",
          },
          MaterialTax: {
            Id: 149,
            Code: "StoreLocation",
            Description: "StoreLocation",
          },
          MaterialBillingNpi: {
            Id: 150,
            Code: "TaxEntityVPH",
            Description: "TaxEntityVPH",
          },
        },
        SuccessMessage: "Rule Type Fetched Successfully",
      },
    }),
}));

jest.mock("../../../../service/masterSetup.service.ts", () => ({
  GetAllMasterLookUpByLookupType: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 159,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

describe("Rule type add update ", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getRuleTypesData: () => void;
  } = {
    setModalOpen: jest.fn(),
    getRuleTypesData: jest.fn(),
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getRuleTypesData: () => void;
    ruleTypeId: number;
    isEditMode: boolean;
  } = {
    setModalOpen: jest.fn(),
    getRuleTypesData: jest.fn(),
    ruleTypeId: 9,
    isEditMode: true,
  };

  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...editProps} />
        </SnackBarProvider>
      );
    });
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...editProps} />
        </SnackBarProvider>
      );
    });
  });

  it("checks the handle change event", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...props} />
        </SnackBarProvider>
      );
    });

    const name = screen
      .getByTestId("name")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(name, { target: { value: "john" } });
    expect(name.value).toBe("john");

    const submittButton = screen.getByTestId(
      "submit-button"
    ) as HTMLButtonElement;

    fireEvent.click(submittButton);
  });

  it("checks the handle change eventinvalid name entry", () => {
    render(
      <SnackBarProvider>
        <RuleTypeModal {...props} />
      </SnackBarProvider>
    );

    const name = screen
      .getByTestId("name")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(name, {
      target: {
        value:
          "jqqqqqqqqqqwwwwwwwwwwhhhhhhhhhhddddddddddoooooooooyyyyyyyyyeeeeeeeeeemmmmmmmmmmohn",
      },
    });
    expect(name.value).toBe(
      "jqqqqqqqqqqwwwwwwwwwwhhhhhhhhhhddddddddddoooooooooyyyyyyyyyeeeeeeeeeemmmmmmmmmmohn"
    );

    const submittButton = screen.getByTestId(
      "submit-button"
    ) as HTMLButtonElement;

    fireEvent.click(submittButton);
  });

  it("check modal close", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeModal {...props} />
        </SnackBarProvider>
      );
    });

    const openModalButton = screen.getByTestId(
      "add-new-rule-type-modal-close-button"
    ) as HTMLButtonElement;
    act(() => {
      fireEvent.click(openModalButton);
    });
  });
});
