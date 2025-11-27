import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import SchedulingModal from "../SchedulingModal";
import "@testing-library/jest-dom/extend-expect";
import { act } from "react-dom/test-utils";



jest.mock("@root/host/src/service/common.service", () => ({
  GetAppointmentType: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 8,
          Code: "#25fe8",
          Description: "Contact lens exam",
        },
        {
          Id: 1,
          Code: "#2ae808",
          Description: "Eye Exam",
        },
        {
          Id: 7,
          Code: "#ffffff",
          Description: "Eye Exam Appointment",
        },
      ],
      SuccessMessage: "Appointment types get successfully",
    },
  }),
  GetBrandDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 4,
          Code: "B4",
          Description: "Brand 4",
        },
        {
          Id: 5,
          Code: "B5",
          Description: "Brand 5",
        },
      ],
    },
  }),
  GetCompanyDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 183,
          Code: "SI",
          Description: "India",
        },
      ],
    },
  }),
  GetCountryDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 183,
          Code: "SI",
          Description: "COLOMBIA",
        },
      ],
    },
  }),
  GetMarketingDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 183,
          Code: "SI",
          Description: "Marketing 1",
        },
      ],
    },
  }),
  GetStoreDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 183,
          Code: "SI",
          Description: "Store 1",
        },
      ],
    },
  }),
  GetCommunicationType: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 194,
          Code: "VEU",
          Description: "Valid Email Update",
        },
      ],
    },
  }),
}));

describe("SchedulingModal", () => {
  const handleClose = jest.fn();
  const props = {
    open: true,
    handleClose: handleClose,
    action: "",
    Id: 0,
  };

  test("renders correctly with initial values", () => {
    render(<SchedulingModal {...props} />);
    const modal = screen.getByTestId("add-myaccount-component");
    expect(modal).toBeInTheDocument();
    const headerTitle = screen.getByText("Add New");
    expect(headerTitle).toBeInTheDocument();
    const sendSmsCheckbox = screen.getByLabelText(
      "Send SMS"
    ) as HTMLInputElement;
    expect(sendSmsCheckbox.checked).toBeFalsy();
    const sendEmailCheckbox = screen.getByLabelText(
      "Send Email"
    ) as HTMLInputElement;
    expect(sendEmailCheckbox.checked).toBeFalsy();
    const saveButton = screen.getByText("SAVE");
    expect(saveButton).toBeInTheDocument();
  });

  test("handles checkbox changes correctly", () => {
    render(<SchedulingModal {...props} />);

    const sendSmsCheckbox = screen.getByLabelText(
      "Send SMS"
    ) as HTMLInputElement;
    fireEvent.click(sendSmsCheckbox);
    expect(sendSmsCheckbox.checked).toBeTruthy();

    const sendEmailCheckbox = screen.getByLabelText(
      "Send Email"
    ) as HTMLInputElement;
    fireEvent.click(sendEmailCheckbox);
    expect(sendEmailCheckbox.checked).toBeTruthy();

    const sendReminderCheckbox = screen.getByLabelText(
      "Is Reminder"
    ) as HTMLInputElement;
    fireEvent.click(sendReminderCheckbox);
    expect(sendReminderCheckbox.checked).toBeTruthy();
  });

  test("should close the modal when the close icon is clicked", () => {
    const mockProps = {
      open: true,
      handleClose: jest.fn(),
      Id: 2,
      action: "",
    };
    render(<SchedulingModal {...mockProps} />);
    const closeIcon = screen.getByAltText("cross-icon");
    fireEvent.click(closeIcon);
    expect(mockProps.handleClose).toHaveBeenCalled();
  });

  test("should render the SendReminderScheduling component when 'Is Reminder' checkbox is checked", () => {
    render(<SchedulingModal {...props} />);

    const isReminderCheckbox = screen.getByLabelText("Is Reminder");
    expect(
      screen.queryByTestId("send-reminder-scheduling")
    ).not.toBeInTheDocument();
    fireEvent.click(isReminderCheckbox);
    expect(screen.getByTestId("send-reminder-scheduling")).toBeInTheDocument();
  });

  test("should render the SendSmsScheduling component when 'Send Sms' checkbox is checked", () => {
    render(<SchedulingModal {...props} />);

    const isReminderCheckbox = screen.getByLabelText("Send SMS");
    expect(screen.queryByTestId("send-sms-my-account")).not.toBeInTheDocument();
    fireEvent.click(isReminderCheckbox);
    expect(screen.getByTestId("send-sms-my-account")).toBeInTheDocument();
  });

  test("should render the SendEmailScheduling component when 'Send Email' checkbox is checked", () => {
    render(<SchedulingModal {...props} />);

    const isReminderCheckbox = screen.getByLabelText("Send Email");
    expect(screen.queryByTestId("send-sms-my-account")).not.toBeInTheDocument();
    fireEvent.click(isReminderCheckbox);
    expect(screen.getByTestId("send-sms-my-account")).toBeInTheDocument();
  });

  test("Autocomplete Works perfectly", async () => {
    render(<SchedulingModal {...props} />);
    const allAutoComplete = await screen.getAllByTestId("multi-select");
    for (let i = 0; i < allAutoComplete.length; i++) {
      const input = (await allAutoComplete[i].querySelector(
        "input"
      )) as HTMLInputElement;
      expect(input).toBeInTheDocument();
      fireEvent.change(input, {
        target: { value: "Option 1" },
      });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "Enter" });
    }
  });

  test("handles the SAVE button click event", () => {
    render(<SchedulingModal {...props} />);

    const saveButton = screen.getByText("SAVE");
    fireEvent.click(saveButton);
    expect(props.handleClose).toHaveBeenCalled();
  });

  test("calls handleClose when the close icon is clicked", () => {
    render(<SchedulingModal {...props} />);

    const closeButton = screen.getByTestId("add-order-component-close");
    fireEvent.click(closeButton);

    expect(props.handleClose).toHaveBeenCalled();
  });

  test("Display the cuttoff component", () => {
    render(<SchedulingModal {...props} />);
    act(() => {
      const sendEmailCheckbox = screen.getByLabelText(
        "Send Email"
      ) as HTMLInputElement;
      fireEvent.click(sendEmailCheckbox);
      const delayTimeCheckbox = screen.getByLabelText(
        "Delay Time?"
      ) as HTMLInputElement;
      fireEvent.click(delayTimeCheckbox);
    });
    const cuttIffComponent = screen.getByTestId("cutoff-container");
    expect(cuttIffComponent).toBeInTheDocument();
  });

  test("Display the appstart component", () => {
    render(<SchedulingModal {...props} />);
    act(() => {
      const checkbox = screen.getByLabelText("Is Reminder") as HTMLInputElement;
      fireEvent.click(checkbox);
      fireEvent.click(checkbox);
    });
    const checkbox2 = screen.getByLabelText(
      "Based on Appointment Time?"
    ) as HTMLInputElement;
    fireEvent.click(checkbox2);
    const appStartComponent = screen.getByTestId("appstart-time");
    expect(appStartComponent).toBeInTheDocument();
  });

  test("Dropdown works properly", async () => {
    render(<SchedulingModal {...props} />);

    await waitFor(() => {
      const dropdown = screen.getByTestId("Appointment Type");
      expect(dropdown.children.length).toBe(3);
      const dropdown2 = screen.getByTestId("Appointment Status");
      expect(dropdown2.children.length).toBe(16);
    });
  });

  test("Dropdown Option Change", async () => {
    render(<SchedulingModal {...props} />);
    await waitFor(() => {
      const dropdown = screen.getByTestId("Appointment Type");
      expect(dropdown.children.length).toBe(3);
      const dropdown2 = screen.getByTestId("Appointment Status");
      expect(dropdown2.children.length).toBe(16);
    });
    const dropdown = (await screen
      .getByTestId("Appointment Type")
      .querySelector("input")) as HTMLInputElement;
    const dropdown2 = (await screen
      .getByTestId("Appointment Status")
      .querySelector("input")) as HTMLInputElement;
    fireEvent.change(dropdown, { target: { value: "Eye Exam" } });
    fireEvent.change(dropdown2, { target: { value: "Booked" } });
    expect(dropdown.value).toBe("Eye Exam");
    expect(dropdown2.value).toBe("Booked");
  });

  test("Clicks on edit button", async () => {
    const mockProps = {
      open: true,
      handleClose: jest.fn(),
      Id: 2,
      action: "edit",
    };
    render(<SchedulingModal {...mockProps} />);
    const editButton = screen.getByTestId("update-btn");
    fireEvent.click(editButton);
  });
});
