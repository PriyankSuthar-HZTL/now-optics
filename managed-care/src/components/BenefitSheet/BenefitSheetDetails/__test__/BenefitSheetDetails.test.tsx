import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import BenefitSheetDetails from "../BenefitSheetDetails";
import { BenefitDataDTO } from "../../../../types/benefitSheet.types";

jest.mock("../../../../service/benefitSheet.service.ts", () => ({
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

describe("BenefitSheetDetails", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    benefitSheetDetailsFromTable: BenefitDataDTO;
  } = {
    setModalOpen: jest.fn(),
    benefitSheetDetailsFromTable: {
      Id: 25,
      InsuranceCarrier: "Ccc",
      InsurancePlan: "sdsad",
      IsAuthorizationRequired: false,
      MemberId: "123456789",
      GroupId: "123456789",
      PreAuthorizationNumber: "123456789",
    },
  };

  const authProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    benefitSheetDetailsFromTable: BenefitDataDTO;
  } = {
    setModalOpen: jest.fn(),
    benefitSheetDetailsFromTable: {
      Id: 25,
      InsuranceCarrier: "Ccc",
      InsurancePlan: "sdsad",
      IsAuthorizationRequired: true,
      MemberId: "123456789",
      GroupId: "123456789",
      PreAuthorizationNumber: "123456789",
    },
  };

  it("should render correctly when api fai", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetDetails {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("should render correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetDetails {...authProps} />
        </SnackBarProvider>
      );
    });
  });

  it("should render correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <BenefitSheetDetails {...props} />
        </SnackBarProvider>
      );
    });

    const printButton = screen.getByTestId("print-button");
    fireEvent.click(printButton);

    const closeButton = screen.getByTestId("close-button");
    fireEvent.click(closeButton);
  });
});
