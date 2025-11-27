import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import RuleTypeTable from "../RuleTypeTable";
import "@testing-library/jest-dom/extend-expect";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/ruleType.service.ts", () => ({
  GetRuleTypesDataGrid: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 8,
              Name: "SOLSTICE",
              EyeExamRenderingNpi: "Set",
              EyeExamTax: "Set",
              EyeExamBillingNpi: "Set",
              MaterialRenderingNpi: "Set",
              MaterialTax: "Set",
              MaterialBillingNpi: "Set",
            },
            {
              Id: 7,
              Name: "MATR",
              EyeExamRenderingNpi: "Blocked",
              EyeExamTax: "Blocked",
              EyeExamBillingNpi: "Blocked",
              MaterialRenderingNpi: "Blocked",
              MaterialTax: "Blocked",
              MaterialBillingNpi: "Blocked",
            },
            {
              Id: 6,
              Name: "MATRCL 2",
              EyeExamRenderingNpi: "Blocked",
              EyeExamTax: "Blocked",
              EyeExamBillingNpi: "Blocked",
              MaterialRenderingNpi: "Blocked",
              MaterialTax: "Blocked",
              MaterialBillingNpi: "Blocked",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 3,
        },
        SuccessMessage: "Rule Type Fetched Successfully",
      },
    }),
}));

describe("testing ", () => {
  it("renders the rule type table component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });
  });

  it("check reload when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check renders the component correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const tableCellName = screen.getAllByTestId("table-cell-name")[0];
    expect(tableCellName).toHaveTextContent("SOLSTICE");

    const tableCellExamRenderingNpi = screen.getAllByTestId(
      "table-cell-exam-rendering-npi"
    )[0];
    expect(tableCellExamRenderingNpi).toHaveTextContent("Set");

    const tableCellExamTaxId = screen.getAllByTestId(
      "table-cell-exam-tax-id"
    )[0];
    expect(tableCellExamTaxId).toHaveTextContent("Set");

    const tableCellExamBillingNpi = screen.getAllByTestId(
      "table-cell-exam-billing-npi"
    )[0];
    expect(tableCellExamBillingNpi).toHaveTextContent("Set");

    const tableCellMaterialRenderingNpi = screen.getAllByTestId(
      "table-cell-material-rendering-npi"
    )[0];
    expect(tableCellMaterialRenderingNpi).toHaveTextContent("Set");

    const tableCellMaterialTaxId = screen.getAllByTestId(
      "table-cell-material-tax-id"
    )[0];
    expect(tableCellMaterialTaxId).toHaveTextContent("Set");

    const tableCellMaterialBillingNpi = screen.getAllByTestId(
      "table-cell-material-billing-npi"
    )[0];
    expect(tableCellMaterialBillingNpi).toHaveTextContent("Set");
  });

  it("check reload when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("rule type table view deactivated record", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedRecordsCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    );
    fireEvent.click(viewDeactivatedRecordsCheckBox);
  });

  it("check rule type table sort ", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const sortButton = screen.getByTestId("sort-button-Name");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("check add new rule type", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const addNewRuleTypeButton = screen.getByTestId("add-new-rule-type-button");
    act(() => {
      fireEvent.click(addNewRuleTypeButton);
    });
  });

  it("check edit rule type", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTypeTable />
        </SnackBarProvider>
      );
    });

    const editRuleTypeButton = screen.getAllByTestId("edit-button")[0];
    act(() => {
      fireEvent.click(editRuleTypeButton);
    });
  });
});
