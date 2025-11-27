import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import BenefitSheet from "../BenefitSheet";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../service/benefitSheet.service.ts", () => ({
  GetBenefitSheetGridData: jest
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
              Id: 13,
              InsuranceCarrier: "Insurance Carrier",
              InsurancePlan: "Insurance Plan 2",
              IsAuthorizationRequired: true,
              MemberId: "string",
              GroupId: "string",
              PreAuthorizationNumber: null,
            },
            {
              Id: 8,
              InsuranceCarrier: "Coast to Coast Vision 2",
              InsurancePlan: "Updated3",
              IsAuthorizationRequired: false,
              MemberId: "string",
              GroupId: "string",
              PreAuthorizationNumber: null,
            },
            {
              Id: 7,
              InsuranceCarrier: "Coast to Coast Vision 2",
              InsurancePlan: "Updated 2",
              IsAuthorizationRequired: true,
              MemberId: "string",
              GroupId: "string",
              PreAuthorizationNumber: "string",
            },
          ],
          CurrentPage: 1,
          PageCount: 1,
          PageSize: 5,
          RowCount: 3,
        },
        SuccessMessage: "Benefit Sheet Fetched Successfully",
      },
    }),
}));

describe("Benefit sheet ", () => {
  it("check component render correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });
  });

  it("check component render correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });
  });

  it("check reload", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });
    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check view deactivated records", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const viewDeactivatedRecordsCheckbox = screen.getByTestId(
      "view-deactivated-records-checkbox"
    );
    fireEvent.click(viewDeactivatedRecordsCheckbox);
  });

  it("check sort", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const sortButton = screen.getByTestId("sort-button-InsuranceCarrier");
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("check add new button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const addNewButton = screen.getByTestId(
      "add-new-benefit-modal-open-button"
    );
    fireEvent.click(addNewButton);
  });

  it("check delete button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const deleteButton = screen.getAllByTestId("delete-button")[0];
    fireEvent.click(deleteButton);
  });

  it("check view details button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const viewDetailsButton = screen.getAllByTestId("view-details-button")[0];
    fireEvent.click(viewDetailsButton);
  });

  it("check copy button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const copyButton = screen.getAllByTestId("copy-button")[0];
    fireEvent.click(copyButton);
  });

  it("check edit button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheet />
        </SnackBarProvider>
      );
    });

    const editButton = screen.getAllByTestId("edit-button")[0];
    fireEvent.click(editButton);
  });
});
