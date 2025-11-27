import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import InsurancePlans from "../InsurancePlans";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";
import { GetInsurancePlansDataGrid } from "../../../service/insurancePlans.service";
import "@testing-library/jest-dom/extend-expect";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: {
        carrierId: 1,
      },
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
    };
  },
}));

jest.mock("../../../service/insurancePlans.service.ts", () => ({
  GetInsurancePlansDataGrid: jest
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
              Id: 11,
              Description: "XVF",
              Code: "ZXCV",
              InsuranceCarrier: "Coast to Coast Vision 2",
              IsDiscounted: true,
              MemberIdMask: "string",
              GroupIdMask: "string",
              PreAuthorization: false,
              IsGroupIdMandatory: true,
              IsEmployeeMandatory: false,
              IsWebExport: true,
              WebName: "string",
            },
            {
              Id: 12,
              Description: "Updated 2",
              Code: "ZMKL",
              InsuranceCarrier: "Coast to Coast Vision 2",
              IsDiscounted: true,
              MemberIdMask: "string",
              GroupIdMask: "string",
              PreAuthorization: true,
              IsGroupIdMandatory: true,
              IsEmployeeMandatory: true,
              IsWebExport: true,
              WebName: "hello world",
            },
            {
              Id: 13,
              Description: "Updated3",
              Code: "JHKO",
              InsuranceCarrier: "Coast to Coast Vision 2",
              IsDiscounted: false,
              MemberIdMask: "string",
              GroupIdMask: "string",
              PreAuthorization: false,
              IsGroupIdMandatory: false,
              IsEmployeeMandatory: false,
              IsWebExport: false,
              WebName: "string",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 10,
          RowCount: 3,
        },
        SuccessMessage: "Insurance Plan Fetched Successfully",
      },
    }),
}));

describe("Insurance plans ", () => {
  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    expect(GetInsurancePlansDataGrid).toBeCalledTimes(2);

    const descriptionCell = screen.getAllByTestId("table-cell-description")[0];
    expect(descriptionCell).toHaveTextContent("XVF");

    const codeCell = screen.getAllByTestId("table-cell-code")[0];
    expect(codeCell).toHaveTextContent("ZXCV");

    const insuranceCarrierCell = screen.getAllByTestId(
      "table-cell-insurance-carrier"
    )[0];
    expect(insuranceCarrierCell).toHaveTextContent("Coast to Coast Vision 2");

    const IsDiscountedCell = screen.getAllByTestId(
      "table-cell-is-discounted"
    )[0];
    expect(IsDiscountedCell).toHaveTextContent("Yes");

    const memberIdMaskCell = screen.getAllByTestId(
      "table-cell-member-id-mask"
    )[0];
    expect(memberIdMaskCell).toHaveTextContent("string");

    const groupIdMaskCell = screen.getAllByTestId(
      "table-cell-group-id-mask"
    )[0];
    expect(groupIdMaskCell).toHaveTextContent("string");

    const preAuthorizationCell = screen.getAllByTestId(
      "table-cell-pre-authorization"
    )[0];
    expect(preAuthorizationCell).toHaveTextContent("No");

    const isGroupIdMandatoryCell = screen.getAllByTestId(
      "table-cell-is-group-id-mandatory"
    )[0];
    expect(isGroupIdMandatoryCell).toHaveTextContent("Yes");

    const isEmployeeMandatoryCell = screen.getAllByTestId(
      "table-cell-is-employee-name-mandatory"
    )[0];
    expect(isEmployeeMandatoryCell).toHaveTextContent("No");

    const isWebExportCell = screen.getAllByTestId(
      "table-cell-is-web-export"
    )[0];
    expect(isWebExportCell).toHaveTextContent("Yes");

    const webNameCell = screen.getAllByTestId("table-cell-web-name")[0];
    expect(webNameCell).toHaveTextContent("string");
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("Check view deactivated record in plans table", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const viewDeactivatedRecordsCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    );
    fireEvent.click(viewDeactivatedRecordsCheckBox);
    fireEvent.click(viewDeactivatedRecordsCheckBox);
  });

  it("Check table sort function", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const sortButton = screen.getByTestId("sort-button-Code");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("Check table filter function", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const filterIcon = screen.getByTestId("filter-icon-Code");
    fireEvent.click(filterIcon);
  });

  it("check delete action", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const deleteButton = screen.getAllByTestId("delete-button")[0];
    fireEvent.click(deleteButton);
  });

  it("check edit action", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsurancePlans />
        </SnackBarProvider>
      );
    });

    const editButton = screen.getAllByTestId("edit-button")[0];
    fireEvent.click(editButton);
  });
});
