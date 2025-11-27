import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Claims from "../Claims";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../service/claims.service.ts", () => ({
  GetClaimsGridData: jest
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
              Id: 1,
              ClaimDate: "2023-07-20T13:52:51.6333333",
              ClaimNumber: "NO1",
              PatientName: "Johnx Doe",
              PatientId: 2,
              OrderNumber: "000001",
              OrderDate: "2023-05-25T00:00:00",
              InsuranceCarrier: "Coast to Coast Vision 2",
              Copay: 100.0,
              InsuranceBalance: 901.0,
              StoreNumber: "0001",
              ClaimStatusId: 15,
              ClaimStatus: "Pending Write Off",
              Collector: "",
            },
            {
              Id: 1,
              ClaimDate: "2023-07-20T13:52:51.6333333",
              ClaimNumber: "NO1",
              PatientName: "Johnx Doe",
              PatientId: 2,
              OrderNumber: "000001",
              OrderDate: "2023-05-25T00:00:00",
              InsuranceCarrier: "Coast to Coast Vision 2",
              Copay: 100.0,
              InsuranceBalance: 901.0,
              StoreNumber: "0001",
              ClaimStatusId: 15,
              ClaimStatus: "Pending Write Off",
              Collector: "",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 5,
          RowCount: 1,
        },
        SuccessMessage: "Billing Claim Fetched Sucessfully",
      },
    }),
}));

jest.mock("../../../service/billingClaimStatus.service.ts", () => ({
  GetBillingClaimStatusDropdownData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 10,
            Code: "Accepted",
            Description: "Accepted",
          },
          {
            Id: 14,
            Code: "cancelled order",
            Description: "cancelled order",
          },
        ],
        SuccessMessage: "Claim Status fetched successfully",
      },
    }),
}));

describe("Claims ", () => {
  it("claims render correctly when api fail", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );
  });

  it("claims render correctly", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );
  });

  it("check status change", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const statusSelect = screen
      .getAllByTestId("claims-select")[0]
      .querySelector("input") as HTMLElement;

    fireEvent.change(statusSelect, { target: { value: "Accepted" } });
  });
  it("check sort", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const sortButton = screen.getByTestId("sort-button-OrderNumber");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("check search", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const fromDateInput = screen.getByTestId("from-order-date-input");
    fireEvent.change(fromDateInput, { target: { value: "2021-07-01" } });

    const toDateInput = screen.getByTestId("to-order-date-input");
    fireEvent.change(toDateInput, { target: { value: "2021-07-30" } });

    const searchButton = screen.getByTestId("search-button");
    fireEvent.click(searchButton);

    const resetButton = screen.getByTestId("reset-button");
    fireEvent.click(resetButton);
  });

  it("check reload", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check hcfa pdf view button", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const hcfaPdfViewButton = screen.getAllByTestId("pdf-button")[0];
    fireEvent.click(hcfaPdfViewButton);
  });

  it("check view claim details button", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const claimId = screen.getAllByTestId("claim-id")[0];
    fireEvent.click(claimId);
  });

  it("check view patient file", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const patientId = screen.getAllByTestId("patient-id")[0];
    fireEvent.click(patientId);
  });

  it("check export to excel", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <Claims />
        </SnackBarProvider>
      )
    );

    const exportToExcelButton = screen.getByTestId(
      "claims-export-to-excel-button"
    );
    fireEvent.click(exportToExcelButton);
  });
});
