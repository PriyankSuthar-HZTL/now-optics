import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Scheduling from "../Scheduling";
import "@testing-library/jest-dom/extend-expect";
import { act } from "react-dom/test-utils";

jest.mock("@/service/patientCommunication.service", () => ({
  GetSchedulerData: jest.fn().mockResolvedValue({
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

describe("Scheduling", () => {
  test("renders the component correctly", () => {
    render(<Scheduling />);
    // const headingElement = screen.getByText("Scheduling Communications");
    // const addButtonElement = screen.getByRole("button", { name: "Add" });
    // const tableElement = screen.getByRole("table");

    // expect(headingElement).toBeInTheDocument();
    // expect(addButtonElement).toBeInTheDocument();
    // expect(tableElement).toBeInTheDocument();
  });

  test("renders AddMyAccountModal when 'Add' button is clicked and closes the modal", () => {
    const { getByText, getByTestId } = render(<Scheduling />);
    act(() => {
      const addButton = getByText("Add");
      fireEvent.click(addButton);
    });
    const modal = getByTestId("add-myaccount-component");
    expect(modal).toBeInTheDocument();
    const closeButton = getByTestId("add-order-component-close");
    fireEvent.click(closeButton);
    expect(modal).not.toBeInTheDocument();
  });

  test("calls handlesort ", async () => {
    const { getByTestId } = render(<Scheduling />);
    const column = getByTestId("sort-click-AppointmentStatus");
    fireEvent.click(column);
  });

  test("should render basic table and open the delete modal", async () => {
    await waitFor(() => {
      render(<Scheduling />);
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
    render(<Scheduling />);
    const checkbox = screen.getByLabelText(
      "View Deactivated"
    ) as HTMLInputElement;
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBeTruthy();
  });
});
