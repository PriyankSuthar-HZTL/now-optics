import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RuleTable from "../RuleTable";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";
import { GetRulesDataGrid } from "../../../../service/rule.service";
import "@testing-library/jest-dom/extend-expect";

jest.mock("../../../../service/rule.service.ts", () => ({
  GetRulesDataGrid: jest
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
              Id: 1,
              Store: "0001",
              InsuranceCarrier: "QKU",
              ClaimType: "User",
              RuleType: "MATR",
              Ein: "1234",
              Npinumber: "1234",
              FromDate: "2023-06-16T12:00:33.356457",
              ToDate: "2024-06-16T12:00:33.3564577",
            },
            {
              Id: 3,
              Store: "0001",
              InsuranceCarrier: "QKU",
              ClaimType: "User",
              RuleType: "FRC_EXAM",
              Ein: "1234",
              Npinumber: "1234",
              FromDate: "2023-06-16T11:57:59.8235321",
              ToDate: "2024-06-16T11:57:59.8235326",
            },
          ],
          CurrentPage: 1,
          PageCount: 2,
          PageSize: 10,
          RowCount: 2,
        },
        SuccessMessage: "Insurance Carrier Fetched Successfully",
      },
    }),
}));

describe("Rule table ", () => {
  it("check renders the component correctly when api fail", async () => {
    render(
      <SnackBarProvider>
        <RuleTable />
      </SnackBarProvider>
    );

    await waitFor(() => {
      expect(GetRulesDataGrid).toHaveBeenCalledTimes(1);
    });
  });

  it("check reload when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const tableCellStore = screen.getAllByTestId("table-cell-store")[0];
    expect(tableCellStore).toBeInTheDocument();
    expect(tableCellStore).toHaveTextContent("0001");

    const tableCellInsuranceCarrier = screen.getAllByTestId(
      "table-cell-insurance-carrier"
    )[0];
    expect(tableCellInsuranceCarrier).toBeInTheDocument();
    expect(tableCellInsuranceCarrier).toHaveTextContent("QKU");

    const tableCellClaimType = screen.getAllByTestId(
      "table-cell-claim-type"
    )[0];
    expect(tableCellClaimType).toBeInTheDocument();
    expect(tableCellClaimType).toHaveTextContent("User");

    const tableCellRuleType = screen.getAllByTestId("table-cell-rule-type")[0];
    expect(tableCellRuleType).toBeInTheDocument();
    expect(tableCellRuleType).toHaveTextContent("MATR");

    const tableCellFromDate = screen.getAllByTestId("table-cell-from-date")[0];
    expect(tableCellFromDate).toBeInTheDocument();
    expect(tableCellFromDate).toHaveTextContent("06/16/2023");

    const tableCellToDate = screen.getAllByTestId("table-cell-to-date")[0];
    expect(tableCellToDate).toBeInTheDocument();
    expect(tableCellToDate).toHaveTextContent("06/16/2024");

    const tableCellEin = screen.getAllByTestId("table-cell-ein")[0];
    expect(tableCellEin).toBeInTheDocument();
    expect(tableCellEin).toHaveTextContent("1234");

    const tableCellNpiNumber = screen.getAllByTestId(
      "table-cell-npi-number"
    )[0];
    expect(tableCellNpiNumber).toBeInTheDocument();
    expect(tableCellNpiNumber).toHaveTextContent("1234");
  });

  it("check add new rule", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });
    const addNewRuleButton = screen.getByTestId("add-new-rule-button");
    fireEvent.click(addNewRuleButton);
  });

  it("check reload", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check view deactivated record button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const viewDeactivatedRecordsCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    );
    fireEvent.click(viewDeactivatedRecordsCheckBox);
  });

  it("check rule table sort ", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const sortButton = screen.getByTestId("sort-button-Store");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("check rule table edit ", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const editButton = screen.getAllByTestId("edit-button")[0];
    fireEvent.click(editButton);
  });

  it("check rule table sort ", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <RuleTable />
        </SnackBarProvider>
      );
    });

    const deleteButton = screen.getAllByTestId("delete-button")[0];
    fireEvent.click(deleteButton);
  });
});
