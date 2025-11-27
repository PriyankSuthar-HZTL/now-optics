import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import OrderCommunication from "../OrderCommunication";
import "@testing-library/jest-dom/extend-expect";
import { act } from "react-dom/test-utils";

jest.mock("@/service/patientCommunication.service", () => ({
  GetOrderData: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 22,
            AppointmentStatus: 1,
            SmsContent: "22 <<>>",
            SmsContentVariables: [42, 40, 41],
            IsSms: true,
            IsEmail: true,
            IsReminder: true,
            IsReminderBasedOnApptStartTime: true,
            Stores: [1, 6],
            CompanyCategoryList: [1, 2, 3],
            StateList: [44, 45],
            AppointmentTypes: [1, 3, 6, 7],
            BrandList: [
              {
                BrandId: 4,
                EmailTemplateId: "Test-23-4-33-New-1",
                PartialEmailTemplateId: null,
                ReminderTime: null,
              },
              {
                BrandId: 5,
                EmailTemplateId: "Test-23-4-33-New-12",
                PartialEmailTemplateId: null,
                ReminderTime: null,
              },
            ],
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

describe("OrderCommunication", () => {
  it("renders the component correctly", () => {
    render(<OrderCommunication />);
    const headingElement = screen.getByText("Order Communications");
    const addButtonElement = screen.getByRole("button", { name: "Add" });
    const tableElement = screen.getByRole("table");

    expect(headingElement).toBeInTheDocument();
    expect(addButtonElement).toBeInTheDocument();
    expect(tableElement).toBeInTheDocument();
  });

  it("opens AddOrder component when 'Add' button is clicked", () => {
    render(<OrderCommunication />);
    const addButton = screen.getByText("Add");
    fireEvent.click(addButton);
    const addOrderComponent = screen.getByTestId("add-order-component");
    expect(addOrderComponent).toBeInTheDocument();
  });

  it("closes AddOrder component when handleClose is called", () => {
    render(<OrderCommunication />);
    const addButton = screen.getByText("Add");
    fireEvent.click(addButton);
    const addOrderComponent = screen.getByTestId("add-order-component");
    expect(addOrderComponent).toBeInTheDocument();

    const closeBtn = screen.getByTestId("add-order-component-close");
    fireEvent.click(closeBtn);
    expect(addOrderComponent).not.toBeInTheDocument();
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(<OrderCommunication />);
    const column = getByTestId("sort-click-IsSms");
    fireEvent.click(column);
  });

  it("should render basic table and open the delete modal", async () => {
    await waitFor(() => {
      render(<OrderCommunication />);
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

  it("click on view deactive checkbox", () => {
    render(<OrderCommunication />);
    const checkbox = screen.getByLabelText(
      "View Deactivated"
    ) as HTMLInputElement;
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBeTruthy();
  });
});
