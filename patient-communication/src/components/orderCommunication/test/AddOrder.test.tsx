import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import AddOrder from "../AddOrder";
import "@testing-library/jest-dom/extend-expect";

describe("AddOrder", () => {
  const props = {
    open: true,
    handleClose: jest.fn(),
    action: "",
    Id: 0,
  };
  test("renders the component correctly", () => {
    render(<AddOrder {...props} />);
  });

  test("handles checkbox changes correctly", () => {
    render(<AddOrder {...props} />);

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

    //Is Reminder?
    const sendReminder = screen.getByLabelText(
      "Is Reminder?"
    ) as HTMLInputElement;
    fireEvent.click(sendReminder);
    expect(sendReminder.checked).toBeTruthy();
  });

  test("Test dropdowns correctly", async () => {
    render(<AddOrder {...props} />);
    const crrier = (await screen
      .getByTestId("Order Status")
      .querySelector("input")) as HTMLInputElement;
    const crrier2 = (await screen
      .getByTestId("Order Type")
      .querySelector("input")) as HTMLInputElement;
    expect(crrier).toBeInTheDocument();
    expect(crrier2).toBeInTheDocument();
    fireEvent.change(crrier, { target: { value: "Van Henry" } });
    fireEvent.change(crrier2, { target: { value: "Van Henry" } });
    expect(crrier.value).toBe("Van Henry");
    expect(crrier2.value).toBe("Van Henry");
  });

  test("Autocomplete Works perfectly", async () => {
    render(<AddOrder {...props} />);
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

  test("handles the Is Day Cutt off time? checkbox", () => {
    render(<AddOrder {...props} />);
    act(() => {
      const sendReminder = screen.getByLabelText(
        "Is Reminder?"
      ) as HTMLInputElement;
      fireEvent.click(sendReminder);
    });
    const dayCutOffTimeCheckbox = screen.getByLabelText(
      "Day Cutt Off Time"
    ) as HTMLInputElement;
    fireEvent.click(dayCutOffTimeCheckbox);
    expect(dayCutOffTimeCheckbox.checked).toBeTruthy();
  });

  test("handles the Delay Time? checkbox", () => {
    render(<AddOrder {...props} />);
    act(() => {
      const sendEmailCheckbox = screen.getByLabelText(
        "Send Email"
      ) as HTMLInputElement;
      fireEvent.click(sendEmailCheckbox);
    });
    const delayTimeCheckbox = screen.getByLabelText(
      "Delay Time?"
    ) as HTMLInputElement;
    fireEvent.click(delayTimeCheckbox);
    expect(delayTimeCheckbox.checked).toBeTruthy();
  });

  test("handles the SAVE button click event", () => {
    render(<AddOrder {...props} />);

    const saveButton = screen.getByText("SAVE");
    fireEvent.click(saveButton);
  });

  test("calls handleClose when the close icon is clicked", () => {
    render(<AddOrder {...props} />);

    const closeButton = screen.getByTestId("add-order-component-close");
    fireEvent.click(closeButton);

    expect(props.handleClose).toHaveBeenCalled();
  });

  test("changes the value of Order Status and Order Type dropdowns", async () => {
    render(<AddOrder {...props} />);

    // Change the value of Order Status dropdown
    const orderStatusDropdown = (await screen.getByTestId(
      "Order Status"
    )) as HTMLInputElement;
    fireEvent.change(orderStatusDropdown, { target: { value: "New Value" } });
    expect(orderStatusDropdown.value).toBe("New Value");

    // Change the value of Order Type dropdown
    const orderTypeDropdown = (await screen.getByTestId(
      "Order Type"
    )) as HTMLInputElement;
    fireEvent.change(orderTypeDropdown, { target: { value: "Another Value" } });
    expect(orderTypeDropdown.value).toBe("Another Value");

    // Additional assertions related to the behavior after changing dropdown values
  });

  test("calls handleOnEdit when UPDATE button is clicked", async () => {
    render(<AddOrder {...props} action="edit" Id={2} />);
    const updateButton = screen.getByTestId("update-btn");
    fireEvent.click(updateButton);
  });
});
