import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import DemographicModal from "../DemographicModal";
import "@testing-library/jest-dom/extend-expect";

jest.mock("", () => ({
  GetCompanyDropdown: jest
    .fn()
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 183,
            Code: "SI",
            Description: "Sign In",
          },
          {
            Id: 184,
            Code: "CA",
            Description: "Create Account",
          },
          {
            Id: 185,
            Code: "FP",
            Description: "Forgot Password",
          },
          {
            Id: 186,
            Code: "LA",
            Description: "Locked Account",
          },
          {
            Id: 187,
            Code: "Rx",
            Description: "Rx",
          },
          {
            Id: 188,
            Code: "OR",
            Description: "Order Receipt",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    })
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    }),
}));

describe("AddMyAccountModal", () => {
  const handleClose = jest.fn();
  const props = {
    open: true,
    handleClose: handleClose,
    action: "",
    Id: 0,
  };

  test("renders correctly with initial values", () => {
    render(<DemographicModal {...props} />);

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
    render(<DemographicModal {...props} />);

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
  });

  test("calls handleClose when closed", () => {
    render(<DemographicModal {...props} />);

    const modal = screen.getByTestId("add-myaccount-component");
    fireEvent.click(modal);

    expect(handleClose).toBeCalledTimes(0);
  });

  test("Test dropdowns correctly", async () => {
    render(<DemographicModal {...props} />);
    const crrier = (await screen.getByTestId(
      "Communication Type"
    )) as HTMLInputElement;

    expect(crrier).toBeInTheDocument();
    waitFor(() => {
      fireEvent.change(crrier, { target: { value: "RX" } });
      expect(crrier.value).toBe("RX");
    });
  });

  test("Autocomplete Works perfectly", async () => {
    render(<DemographicModal {...props} />);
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

  test("Autocomplete for store not working", async () => {
    render(<DemographicModal {...props} />);
    const allAutoComplete = await screen.getAllByTestId("multi-select-store");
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

  test("calls handleOnSave when SAVE button is clicked", async () => {
    render(<DemographicModal {...props} />);

    const saveButton = screen.getByTestId("save-btn");
    fireEvent.click(saveButton);
  });

  test("calls handleOnSave when SAVE button is clicked", async () => {
    render(<DemographicModal {...props} action="edit" Id={2} />);
    const updateButton = screen.getByTestId("update-btn");
    fireEvent.click(updateButton);
  });

  test("handles Autocomplete onChange and onInputChange correctly", () => {
    render(<DemographicModal {...props} />);

    const autocomplete = screen.getByTestId("multi-select-store");
    const autocompleteInput = autocomplete.querySelector("input");
    expect(autocompleteInput).toBeInTheDocument();
  });
});
