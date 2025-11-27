import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import InsuranceCarriers from "../InsuranceCarriers";
import { GetInsuranceCarriersGridData } from "../../../service/insuranceCarrier.service";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";
import "@testing-library/jest-dom/extend-expect";

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: {},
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

jest.mock("../../../service/insuranceCarrier.service.ts", () => ({
  GetInsuranceCarriersGridData: jest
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
              Id: 35,
              Code: "PLP",
              CarrierType: "Vision",
              Description: "Insurance Carrier",
              IsGroupIdMandatory: true,
              IsMemberIdMandatory: true,
              IsEmployerNameMandatory: true,
              IsAuthorizationRequired: true,
              ProcessMode: "Trizetto",
              BillingCptCodeIdForExistingPatient: "CPT-01",
              BillingCptCodeIdForNewPatient: "CPT-01",
            },
            {
              Id: 30,
              Code: "POP",
              CarrierType: "Vision",
              Description: "Insurance Carrier",
              IsGroupIdMandatory: true,
              IsMemberIdMandatory: true,
              IsEmployerNameMandatory: true,
              IsAuthorizationRequired: true,
              ProcessMode: "Trizetto",
              BillingCptCodeIdForExistingPatient: "CPT-01",
              BillingCptCodeIdForNewPatient: "CPT-01",
            },
            {
              Id: 35,
              Code: "PLP",
              CarrierType: "Vision",
              Description: "Insurance Carrier",
              IsGroupIdMandatory: false,
              IsMemberIdMandatory: false,
              IsEmployerNameMandatory: false,
              IsAuthorizationRequired: false,
              ProcessMode: "Trizetto",
              BillingCptCodeIdForExistingPatient: "CPT-01",
              BillingCptCodeIdForNewPatient: "CPT-01",
            },
            {
              Id: 30,
              Code: "POP",
              CarrierType: "Vision",
              Description: "Insurance Carrier",
              IsGroupIdMandatory: true,
              IsMemberIdMandatory: true,
              IsEmployerNameMandatory: true,
              IsAuthorizationRequired: true,
              ProcessMode: "Trizetto",
              BillingCptCodeIdForExistingPatient: "CPT-01",
              BillingCptCodeIdForNewPatient: "CPT-01",
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 25,
        },
        SuccessMessage: "Insurance Carrier Fetched Successfully",
      },
    }),
}));

describe("insurence carrier ", () => {
  it("renders the component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
  });
  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    expect(GetInsuranceCarriersGridData).toHaveBeenCalledTimes(2);
    const tableCellCode = screen.getAllByTestId("table-cell-code")[0];
    expect(tableCellCode).toBeInTheDocument();
    expect(tableCellCode).toHaveTextContent("PLP");
    const tableCellCarrierType = screen.getAllByTestId(
      "table-cell-carrier-type"
    )[0];
    expect(tableCellCarrierType).toBeInTheDocument();
    expect(tableCellCarrierType).toHaveTextContent("Vision");
    const tableCellDescription = screen.getAllByTestId(
      "table-cell-description"
    )[0];
    expect(tableCellDescription).toBeInTheDocument();
    expect(tableCellDescription).toHaveTextContent("Insurance Carrier");
    const tableCellIsGroupIdMandatory = screen.getAllByTestId(
      "table-cell-is-group-id-mandatory"
    )[0];
    expect(tableCellIsGroupIdMandatory).toBeInTheDocument();
    expect(tableCellIsGroupIdMandatory).toHaveTextContent("Yes");
    const tableCellIsMemberIdMandatory = screen.getAllByTestId(
      "table-cell-is-member-id-mandatory"
    )[0];
    expect(tableCellIsMemberIdMandatory).toBeInTheDocument();
    expect(tableCellIsMemberIdMandatory).toHaveTextContent("Yes");
    const tableCellIsEmployerNameMandatory = screen.getAllByTestId(
      "table-cell-is-employer-name-mandatory"
    )[0];
    expect(tableCellIsEmployerNameMandatory).toBeInTheDocument();
    expect(tableCellIsEmployerNameMandatory).toHaveTextContent("Yes");
    const tableCellIsAuthorizationRequired = screen.getAllByTestId(
      "table-cell-is-authorization-required"
    )[0];
    expect(tableCellIsAuthorizationRequired).toBeInTheDocument();
    expect(tableCellIsAuthorizationRequired).toHaveTextContent("Yes");
    const tableCellProcessMode = screen.getAllByTestId(
      "table-cell-process-mode"
    )[0];
    expect(tableCellProcessMode).toBeInTheDocument();
    expect(tableCellProcessMode).toHaveTextContent("Trizetto");
    const tableCellBillingCptCodeIdForExistingPatient = screen.getAllByTestId(
      "table-cell-billing-cpt-code-id-for-existing-patient"
    )[0];
    expect(tableCellBillingCptCodeIdForExistingPatient).toBeInTheDocument();
    expect(tableCellBillingCptCodeIdForExistingPatient).toHaveTextContent(
      "CPT-01"
    );
    const tableCellBillingCptCodeIdForNewPatient = screen.getAllByTestId(
      "table-cell-billing-cpt-code-id-for-new-patient"
    )[0];
    expect(tableCellBillingCptCodeIdForNewPatient).toBeInTheDocument();
    expect(tableCellBillingCptCodeIdForNewPatient).toHaveTextContent("CPT-01");
  });
  it("Add new carrier modal open", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    const openButton = screen.getByTestId(
      "add-new-carrier-modal-open-button"
    ) as HTMLButtonElement;
    fireEvent.click(openButton);
  });
  it("Check Code sort button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    const sortButton = screen.getByTestId(
      "sort-button-Code"
    ) as HTMLButtonElement;
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });
  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    const reloadButton = screen.getByTestId(
      "reload-button"
    ) as HTMLButtonElement;
    fireEvent.click(reloadButton);
  });
  it("Check delete insurance carrier", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    const deleteButton = screen.getAllByTestId(
      "delete-button"
    )[0] as HTMLButtonElement;
    fireEvent.click(deleteButton);
  });

  it("Check edit insurance carrier", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });

    const editButton = screen.getAllByTestId(
      "edit-button"
    )[0] as HTMLButtonElement;

    fireEvent.click(editButton);
  });

  it("Check view insurance plans", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });

    const viewPlanButton = screen.getAllByTestId(
      "view-plan-button"
    )[0] as HTMLButtonElement;
    fireEvent.click(viewPlanButton);
  });
  it("Check View deactivated record in insurence crrier table", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <InsuranceCarriers />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedRecordsCheckBox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedRecordsCheckBox);
    fireEvent.click(viewDeactivatedRecordsCheckBox);
  });
});
