import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SendReminderScheduling from "../SendReminderScheduling";
import {
  SendReminderSchedulingProps,
} from "@/types/patientCommunication.types";
import "@testing-library/jest-dom/extend-expect";

describe("SendReminderScheduling", () => {
  const mockSetSchedulinReminder = jest.fn();

  const mockProps: SendReminderSchedulingProps = {
    schedulingReminder: [
      {
        data: [
          {
            totalReminder: {
              hours: "1",
              mins: "30",
            },
            brand: "Brand1",
            value: {
              value: "Template1",
              error: "",
            },
            templateValue: {
              value: "Template1Value",
              error: "",
            },
            Id: 1,
          },
        ],
      },
    ],
    setSchedulinReminder: mockSetSchedulinReminder,
    scheduling: true,
  };

  test("renders SendReminderScheduling component", () => {
    render(<SendReminderScheduling {...mockProps} />);

    // Replace the 'data-testid' value with the actual value from your component
    const sendReminderSchedulingElement = screen.getByTestId(
      "send-reminder-scheduling"
    );
    expect(sendReminderSchedulingElement).toBeInTheDocument();
  });

  test("clicking on '+' button adds a new reminder item", () => {
    render(<SendReminderScheduling {...mockProps} />);

    const addButton = screen.getByText("+");
    fireEvent.click(addButton);

    // Verify that the setSchedulinReminder function was called with the correct data
    expect(mockSetSchedulinReminder).toHaveBeenCalledTimes(1);
    // You may add more specific assertions on the data that was passed to the function, if needed.
  });

  test("Should call setSchedulinReminder once on input change", () => {
    render(<SendReminderScheduling {...mockProps} scheduling={true} />);
    const mockEvent = {
      target: {
        value: "Test Value",
      },
    };
    const inputElement = screen.getAllByPlaceholderText("Reminder Template ID");
    fireEvent.change(inputElement[0], mockEvent);
    fireEvent.change(inputElement[1], mockEvent);
    expect(mockProps.setSchedulinReminder).toHaveBeenCalledTimes(2);
  });

  // test("Should render all + button", () => {
  //   render(
  //     <SendReminderScheduling
  //       schedulingReminder={props}
  //       setSchedulinReminder={setSchedulingReminderMock}
  //     />
  //   );
  //   const addButton = screen.getAllByRole("button");
  //   expect(addButton).toHaveLength(9);
  // });

  test("should increment total and totalReminder when the add button is clicked", () => {
    const setSchedulinReminderMock = jest.fn();

    render(<SendReminderScheduling {...mockProps} scheduling={true} />);
    const addButton = screen.getAllByRole("button");
    for (let i = 0; i < addButton.length; i++) {
      fireEvent.click(addButton[i]);
    }
    expect(setSchedulinReminderMock).toHaveBeenCalledTimes(3);
  });

  test("dropdown works correctly", () => {
    render(<SendReminderScheduling {...mockProps} scheduling={true} />);

    const hourDropDown = screen.getByTestId("Hours") as HTMLSelectElement;

    const minDropDown = screen.getByTestId("Minutes") as HTMLSelectElement;

    expect(hourDropDown).toBeInTheDocument();
    expect(minDropDown).toBeInTheDocument();
    fireEvent.change(hourDropDown, { target: { value: "12" } });
    fireEvent.change(minDropDown, { target: { value: "15" } });
    expect(hourDropDown.value).toBe("1");
    expect(minDropDown.value).toBe("30");
  });
});
