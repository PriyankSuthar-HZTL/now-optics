import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RuleModal from "../RuleModal";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/rule.service.ts", () => ({
  AddRule: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "rule added successfully.",
      },
    }),
  UpdateRule: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "rule updated successfully.",
      },
    }),
  GetRuleById: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Id: 16,
          BillingStoreInsuranceCarrierRuleType: {
            Id: 7,
            Code: "MATR",
            Description: "MATR",
          },
          ClaimType: {
            Id: 154,
            Code: "Exam",
            Description: "Exam",
          },
          InsuranceCarrier: {
            Id: 65,
            Code: "QJUTTETw3",
            Description: "Coast to Coast Vision",
          },
          Store: {
            Id: 15011,
            Code: "0113",
            Description: "Stanton Optical - San Diego (Stonecrest)",
          },
          FromDate: "2023-08-01T00:00:00",
          ToDate: "2023-08-16T00:00:00",
          Ein: "erer",
          Npinumber: "eerer",
        },
        SuccessMessage: "Rule Fetched Successfully",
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
            Id: 48,
            Code: "LKO",
            Description: "Coast to Coast Vision",
          },
          {
            Id: 50,
            Code: "WWW",
            Description: "Coast to Coast Vision",
          },
        ],
        SuccessMessage: "Insurance Carrier Fetched Successfully",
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
            Id: 48,
            Code: "LKO",
            Description: "Coast to Coast Vision",
          },
          {
            Id: 50,
            Code: "WWW",
            Description: "Coast to Coast Vision",
          },
        ],
        SuccessMessage: "Insurance Carrier Fetched Successfully",
      },
    }),
}));

jest.mock("../../../../../../host/src/service/common.service", () => ({
  GetStoreDropdown: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 48,
            Code: "LKO",
            Description: "Coast to Coast Vision",
          },
          {
            Id: 50,
            Code: "WWW",
            Description: "Coast to Coast Vision",
          },
        ],
        SuccessMessage: "Insurance Carrier Fetched Successfully",
      },
    }),
}));

jest.mock("../../../../service/ruleType.service.ts", () => ({
  GetRuleTypesDropdownData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 48,
            Code: "LKO",
            Description: "Coast to Coast Vision",
          },
          {
            Id: 50,
            Code: "WWW",
            Description: "Coast to Coast Vision",
          },
        ],
        SuccessMessage: "Insurance Carrier Fetched Successfully",
      },
    }),
}));

describe("rule  ", () => {
  const props: { setModalOpen: React.Dispatch<React.SetStateAction<boolean>> } =
    {
      setModalOpen: jest.fn(),
    };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    editMode: boolean;
    editRuleId: number;
  } = {
    setModalOpen: jest.fn(),
    editMode: true,
    editRuleId: 1,
  };

  it("renders the component correctly when api fail", () => {
    render(
      <SnackBarProvider>
        <RuleModal {...props} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly in edit mode when api fail", () => {
    render(
      <SnackBarProvider>
        <RuleModal {...editProps} />
      </SnackBarProvider>
    );
  });

  it("check fill add rule form and submit", async () => {
    render(
      <SnackBarProvider>
        <RuleModal {...props} />
      </SnackBarProvider>
    );

    const storeAutocomplete = await waitFor(
      () =>
        screen
          .getByTestId("store-select")
          .querySelector("input") as HTMLInputElement
    );
    fireEvent.change(storeAutocomplete, { target: { value: "Cost" } });

    fireEvent.keyDown(storeAutocomplete, { key: "ArrowDown" });
    fireEvent.keyDown(storeAutocomplete, { key: "Enter" });

    const fromDateInput = screen.getByTestId(
      "add-new-rule-from-date-input"
    ) as HTMLInputElement;
    fireEvent.change(fromDateInput, { target: { value: "02/01/2023" } });
    expect(fromDateInput.value).toBe("02/01/2023");

    const toDateInput = screen.getByTestId(
      "add-new-rule-to-date-input"
    ) as HTMLInputElement;
    fireEvent.change(toDateInput, { target: { value: "03/01/2023" } });
    expect(toDateInput.value).toBe("03/01/2023");

    const ein = screen
      .getByTestId("ein")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(ein, { target: { value: "232323" } });
    expect(ein.value).toBe("232323");

    const npiNumber = screen
      .getByTestId("npiNumber")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(npiNumber, { target: { value: "656434" } });
    expect(npiNumber.value).toBe("656434");

    const submitButton = screen.getByTestId(
      "add-new-rule-modal-add-button"
    ) as HTMLInputElement;

    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });

  it("check invalid date", async () => {
    render(
      <SnackBarProvider>
        <RuleModal {...props} />
      </SnackBarProvider>
    );

    const fromDateInput = screen.getByTestId(
      "add-new-rule-from-date-input"
    ) as HTMLInputElement;
    fireEvent.change(fromDateInput, { target: { value: "03/01/2023" } });
    expect(fromDateInput.value).toBe("03/01/2023");

    const toDateInput = screen.getByTestId(
      "add-new-rule-to-date-input"
    ) as HTMLInputElement;
    fireEvent.change(toDateInput, { target: { value: "02/01/2023" } });
    expect(toDateInput.value).toBe("02/01/2023");

    const submitButton = screen.getByTestId(
      "add-new-rule-modal-add-button"
    ) as HTMLInputElement;
    fireEvent.click(submitButton);
  });

  it("check invalid ein and npi", async () => {
    render(
      <SnackBarProvider>
        <RuleModal {...props} />
      </SnackBarProvider>
    );

    const ein = screen
      .getByTestId("ein")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(ein, { target: { value: "1111111111111111" } });
    expect(ein.value).toBe("1111111111111111");

    const npiNumber = screen
      .getByTestId("npiNumber")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(npiNumber, { target: { value: "1111111111111111" } });
    expect(npiNumber.value).toBe("1111111111111111");

    const submitButton = screen.getByTestId(
      "add-new-rule-modal-add-button"
    ) as HTMLInputElement;
    fireEvent.click(submitButton);
  });

  it("check fill add rule form and submit in edit mode", async () => {
    render(
      <SnackBarProvider>
        <RuleModal {...editProps} />
      </SnackBarProvider>
    );

    const storeAutocomplete = await waitFor(
      () =>
        screen
          .getByTestId("store-select")
          .querySelector("input") as HTMLInputElement
    );
    fireEvent.change(storeAutocomplete, { target: { value: "Cost" } });

    fireEvent.keyDown(storeAutocomplete, { key: "ArrowDown" });
    fireEvent.keyDown(storeAutocomplete, { key: "Enter" });

    const fromDateInput = screen.getByTestId(
      "add-new-rule-from-date-input"
    ) as HTMLInputElement;
    fireEvent.change(fromDateInput, { target: { value: "02/01/2023" } });
    expect(fromDateInput.value).toBe("02/01/2023");

    const toDateInput = screen.getByTestId(
      "add-new-rule-to-date-input"
    ) as HTMLInputElement;
    fireEvent.change(toDateInput, { target: { value: "03/01/2023" } });
    expect(toDateInput.value).toBe("03/01/2023");

    const ein = screen
      .getByTestId("ein")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(ein, { target: { value: "232323" } });
    expect(ein.value).toBe("232323");

    const npiNumber = screen
      .getByTestId("npiNumber")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(npiNumber, { target: { value: "656434" } });
    expect(npiNumber.value).toBe("656434");

    const submitButton = screen.getByTestId(
      "add-new-rule-modal-add-button"
    ) as HTMLInputElement;

    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
  });

  it("check close modal", async () => {
    render(
      <SnackBarProvider>
        <RuleModal {...props} />
      </SnackBarProvider>
    );

    const closeButton = screen.getByTestId(
      "add-new-rule-modal-close-button"
    ) as HTMLInputElement;
    fireEvent.click(closeButton);
  });
});
