import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Demographic from "../Demographic";
import { act } from "react-dom/test-utils";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

jest.mock("@/service/patientCommunication.service", () => ({
  GetDemographicData: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 1,
            CommunicationType: "MyAccount Consent For 18+ Age",
            SmsContent: "Please share your Experience",
            SmsVariables: [15, 16, 17],
            SendSms: true,
            SendEmail: true,
          },
          {
            Id: 11,
            CommunicationType: "MyAccount Consent For 18+ Age",
            SmsContent: "Hello <<>> , please share your experice <<>>",
            SmsVariables: [30, 31],
            SendSms: false,
            SendEmail: false,
          },
          {
            Id: 17,
            CommunicationType: "MyAccount Consent For 18+ Age",
            SmsContent: "Hello <<>> , please share your experice <<>>",
            SmsVariables: [30, 31],
            SendSms: false,
            SendEmail: false,
          },
          {
            Id: 18,
            CommunicationType: "MyAccount Consent For 18+ Age",
            SmsContent: "Hello <<>> , please share your experice <<>>",
            SmsVariables: [30, 31],
            SendSms: false,
            SendEmail: false,
          },
          {
            Id: 19,
            CommunicationType: "MyAccount Consent For 18+ Age",
            SmsContent: "Hello <<>> , please share your experice <<>>",
            SmsVariables: [30, 31],
            SendSms: true,
            SendEmail: true,
          },
        ],
        CurrentPage: 1,
        PageCount: 1,
        PageSize: 10,
        RowCount: 5,
      },
      SuccessMessage: "Patient Communication Data already exists ",
    },
  }),
}));

jest.mock(
  "../../../../../host/src/components/confirmationModal/ConfirmationModal",
  () => {
    return {
      __esModule: true,
      default: (props: ConfirmationModalProps) => (
        <div data-testid="confirmation-modal" {...props} />
      ),
    };
  }
);

describe("Demographic", () => {
  test("renders the component correctly", () => {
    render(<Demographic />);
    const headingElement = screen.getByText("Contact Information");
    const addButtonElement = screen.getByRole("button", { name: "Add" });
    const tableElement = screen.getByRole("table");

    expect(headingElement).toBeInTheDocument();
    expect(addButtonElement).toBeInTheDocument();
    expect(tableElement).toBeInTheDocument();
  });

  test("renders AddMyAccountModal when 'Add' button is clicked and closes the modal", () => {
    const { getByText, getByTestId } = render(<Demographic />);
    const addButton = getByText("Add");
    fireEvent.click(addButton);
    const modal = getByTestId("add-myaccount-component");
    expect(modal).toBeInTheDocument();
    const closeButton = getByTestId("add-order-component-close");
    fireEvent.click(closeButton);
    expect(modal).not.toBeInTheDocument();
  });

  test("calls handlesort ", async () => {
    const { getByTestId } = render(<Demographic />);
    const column = getByTestId("sort-click-CommunicationType");
    fireEvent.click(column);
  });

  test("calls the delete action and open the modal", async () => {
    const { getAllByTestId, getByTestId } = render(<Demographic />);
    const deleteButton = getAllByTestId("table-delete-button");
    act(() => {
      fireEvent.click(deleteButton[0]);
    });
    const element = getByTestId("delete-modal");
    expect(element).toBeInTheDocument();
  });

  test("should render basic table and open the delete modal", async () => {
    await waitFor(() => {
      render(<Demographic />);
    });

    const tableElement = screen.getByTestId("basic-table");
    expect(tableElement).toBeInTheDocument();
    const editBtn = screen.getAllByTestId("table-edit-button")[0];
    expect(editBtn).toBeInTheDocument();
    const deleteBtn = screen.getAllByTestId("table-delete-button")[0];
    expect(deleteBtn).toBeInTheDocument();
    act(() => {
      fireEvent.click(deleteBtn);
    });
    const modal = screen.getByTestId("delete-confirm-modal");
    expect(modal).toBeInTheDocument();
    fireEvent.click(editBtn);
  });

  test("click on view deactive checkbox", () => {
    render(<Demographic />);
    const checkbox = screen.getByLabelText(
      "View Deactivated"
    ) as HTMLInputElement;
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBeTruthy();
  });
});
