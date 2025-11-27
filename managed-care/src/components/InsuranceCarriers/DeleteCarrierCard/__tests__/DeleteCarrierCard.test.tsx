import { fireEvent, render, screen } from "@testing-library/react";
import DeleteCarrierCard from "../DeleteCarrierCard";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";
import { DeleteInsuranceCarrier } from "../../../../service/insuranceCarrier.service";

jest.mock("../../../../service/insuranceCarrier.service.ts", () => ({
  DeleteInsuranceCarrier: jest
    .fn()
    .mockRejectedValueOnce({
      data: {
        Error: {
          Description: "Insurance Carrier Id Not Found",
          Code: "Setup_ManagedCare_InsuranceCarrierIdNotFound",
          Message: "Insurance Carrier Id Not Found",
          ResolvingHelpText: "Insurance Carrier Id Not Found",
        },
        Result: null,
        SuccessMessage: null,
      },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          insuranceCarrierId: 61,
        },
        SuccessMessage: "Insurance Carrier Deleted Successfully",
      },
    }),
}));

const props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: number;
} = {
  setModalOpen: jest.fn(),
  id: 0,
};

describe("DeleteCarrierCard", () => {
  it("should render correctly", () => {
    render(
      <SnackBarProvider>
        <DeleteCarrierCard {...props} />
      </SnackBarProvider>
    );
  });

  it("check cancel button", () => {
    render(
      <SnackBarProvider>
        <DeleteCarrierCard {...props} />
      </SnackBarProvider>
    );

    const cancelButton = screen.getByTestId(
      "insurance-carrier-delete-modal-close-button"
    );

    fireEvent.click(cancelButton);
  });

  it("check delete button when api fail", () => {
    render(
      <SnackBarProvider>
        <DeleteCarrierCard {...props} />
      </SnackBarProvider>
    );

    const deleteButton = screen.getByTestId(
      "insurance-carrier-delete-modal-delete-button"
    );

    fireEvent.click(deleteButton);
  });

  it("check delete operation success condition", () => {
    render(
      <SnackBarProvider>
        <DeleteCarrierCard {...props} />
      </SnackBarProvider>
    );

    const deleteButton = screen.getByTestId(
      "insurance-carrier-delete-modal-delete-button"
    );

    fireEvent.click(deleteButton);

    expect(DeleteInsuranceCarrier).toBeCalledTimes(2);
  });
});
