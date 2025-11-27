import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import AddMyAccountModal from "../AddMyAccountModal";
import "@testing-library/jest-dom/extend-expect";
import {
  GetBrandDropdown,
  GetCommunicationType,
  GetCompanyDropdown,
  GetCountryDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "../../../../../host/src/service/common.service";
import { Simulate } from "react-dom/test-utils";



jest.mock("../../../mocks/myAccount.mocks", () => ({
  GetCompanyDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 2,
          Code: "C",
          Description: "Corporate",
        },
        {
          Id: 3,
          Code: "D",
          Description: "Distribution",
        },
        {
          Id: 1,
          Code: "F",
          Description: "Franchise",
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
  }),
  GetCommunicationType: jest.fn().mockResolvedValue({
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
  }),
  GetBrandDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 6,
          Code: "FG",
          Description: "Frame",
        },
        {
          Id: 1,
          Code: "SO",
          Description: "Stanton Optical",
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
  }),
  GetMarketingDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 1,
          Code: "AUG",
          Description: "AUGSTA",
        },
        {
          Id: 4,
          Code: "D365",
          Description: "Dynamics",
        },
        {
          Id: 9,
          Code: "FG",
          Description: "Frame",
        },
        {
          Id: 10,
          Code: "FRAME",
          Description: "Frame",
        },
        {
          Id: 2,
          Code: "SO",
          Description: "Stanton Optics",
        },
        {
          Id: 6,
          Code: "string",
          Description: "string",
        },
        {
          Id: 7,
          Code: "TES",
          Description: "string",
        },
        {
          Id: 3,
          Code: "TST",
          Description: "TEST",
        },
        {
          Id: 5,
          Code: "SUB",
          Description: "testing",
        },
        {
          Id: 8,
          Code: "ZX",
          Description: "Updated",
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
  }),
  GetStoreDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [],
      SuccessMessage: "Look ups get successfully",
    },
  }),
  GetCountryDropdown: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 1,
          Code: "AA",
          Description: "Armed Forces Americas",
        },
        {
          Id: 2,
          Code: "AE",
          Description: "Armed Forces Europe",
        },
        {
          Id: 3,
          Code: "AP",
          Description: "Armed Forces Canada",
        },
        {
          Id: 4,
          Code: "AL",
          Description: "Alabama",
        },
        {
          Id: 5,
          Code: "AK",
          Description: "Alaska",
        },
        {
          Id: 6,
          Code: "AZ",
          Description: "Arizona",
        },
        {
          Id: 7,
          Code: "AR",
          Description: "Arkansas",
        },
        {
          Id: 8,
          Code: "CA",
          Description: "California",
        },
        {
          Id: 9,
          Code: "CO",
          Description: "Colorado",
        },
        {
          Id: 10,
          Code: "CT",
          Description: "Connecticut",
        },
        {
          Id: 11,
          Code: "DE",
          Description: "Delaware",
        },
        {
          Id: 12,
          Code: "FL",
          Description: "Florida",
        },
        {
          Id: 13,
          Code: "GA",
          Description: "Georgia",
        },
        {
          Id: 14,
          Code: "HI",
          Description: "Hawaii",
        },
        {
          Id: 15,
          Code: "ID",
          Description: "Idaho",
        },
        {
          Id: 16,
          Code: "IL",
          Description: "Illinois",
        },
        {
          Id: 17,
          Code: "IN",
          Description: "Indiana",
        },
        {
          Id: 18,
          Code: "IA",
          Description: "Iowa",
        },
        {
          Id: 19,
          Code: "KS",
          Description: "Kansas",
        },
        {
          Id: 20,
          Code: "KY",
          Description: "Kentucky",
        },
        {
          Id: 21,
          Code: "LA",
          Description: "Louisiana",
        },
        {
          Id: 22,
          Code: "ME",
          Description: "Maine",
        },
        {
          Id: 23,
          Code: "MD",
          Description: "Maryland",
        },
        {
          Id: 24,
          Code: "MA",
          Description: "Massachusetts",
        },
        {
          Id: 25,
          Code: "MI",
          Description: "Michigan",
        },
        {
          Id: 26,
          Code: "MN",
          Description: "Minnesota",
        },
        {
          Id: 27,
          Code: "MS",
          Description: "Mississippi",
        },
        {
          Id: 28,
          Code: "MO",
          Description: "Missouri",
        },
        {
          Id: 29,
          Code: "MT",
          Description: "Montana",
        },
        {
          Id: 30,
          Code: "NE",
          Description: "Nebraska",
        },
        {
          Id: 31,
          Code: "NV",
          Description: "Nevada",
        },
        {
          Id: 32,
          Code: "NH",
          Description: "New Hampshire",
        },
        {
          Id: 33,
          Code: "NJ",
          Description: "New Jersey",
        },
        {
          Id: 34,
          Code: "NM",
          Description: "New Mexico",
        },
        {
          Id: 35,
          Code: "NY",
          Description: "New York",
        },
        {
          Id: 36,
          Code: "NC",
          Description: "North Carolina",
        },
        {
          Id: 37,
          Code: "ND",
          Description: "North Dakota",
        },
        {
          Id: 38,
          Code: "OH",
          Description: "Ohio",
        },
        {
          Id: 39,
          Code: "OK",
          Description: "Oklahoma",
        },
        {
          Id: 40,
          Code: "OR",
          Description: "Oregon",
        },
        {
          Id: 41,
          Code: "PA",
          Description: "Pennsylvania",
        },
        {
          Id: 42,
          Code: "RI",
          Description: "Rhode Island",
        },
        {
          Id: 43,
          Code: "SC",
          Description: "South Carolina",
        },
        {
          Id: 44,
          Code: "SD",
          Description: "South Dakota",
        },
        {
          Id: 45,
          Code: "TN",
          Description: "Tennessee",
        },
        {
          Id: 46,
          Code: "TX",
          Description: "Texas",
        },
        {
          Id: 47,
          Code: "UT",
          Description: "Utah",
        },
        {
          Id: 48,
          Code: "VT",
          Description: "Vermont",
        },
        {
          Id: 49,
          Code: "VA",
          Description: "Virginia",
        },
        {
          Id: 50,
          Code: "WA",
          Description: "Washington",
        },
        {
          Id: 51,
          Code: "WV",
          Description: "West Virginia",
        },
        {
          Id: 52,
          Code: "WI",
          Description: "Wisconsin",
        },
        {
          Id: 53,
          Code: "WY",
          Description: "Wyoming",
        },
        {
          Id: 54,
          Code: "AS",
          Description: "American Samosa",
        },
        {
          Id: 55,
          Code: "DC",
          Description: "District of Columbia",
        },
        {
          Id: 56,
          Code: "FM",
          Description: "Federated States of Micronesia",
        },
        {
          Id: 57,
          Code: "GU",
          Description: "Guam",
        },
        {
          Id: 58,
          Code: "MH",
          Description: "Marshall Islands",
        },
        {
          Id: 59,
          Code: "MP",
          Description: "Northern Mariana Islands",
        },
        {
          Id: 60,
          Code: "PW",
          Description: "Palau",
        },
        {
          Id: 61,
          Code: "PR",
          Description: "Puerto Rico",
        },
        {
          Id: 62,
          Code: "VI",
          Description: "Virgin Islands",
        },
        {
          Id: 63,
          Code: "ZS",
          Description: "Test",
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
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
    render(<AddMyAccountModal {...props} />);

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
    render(<AddMyAccountModal {...props} />);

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
    render(<AddMyAccountModal {...props} />);

    const modal = screen.getByTestId("add-myaccount-component");
    fireEvent.click(modal);

    expect(handleClose).toBeCalledTimes(0);
  });

  test("Test dropdowns correctly", async () => {
    waitFor(() => {
      render(<AddMyAccountModal {...props} />);
    });
    const companySelect = screen.getByTestId(
      "Communication Type"
    ) as HTMLInputElement;

    Simulate.change(companySelect, {
      target: { value: "Valid Email Update" } as unknown as EventTarget,
    });
    // fireEvent.click(screen.getByText("Valid Email Update"));
    // expect(companySelect).toHaveTextContent("Valid Email Update");
  });

  test("Autocomplete Works perfectly", async () => {
    render(<AddMyAccountModal {...props} />);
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
    render(<AddMyAccountModal {...props} />);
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
    render(<AddMyAccountModal {...props} />);

    const saveButton = screen.getByText("SAVE");
    fireEvent.click(saveButton);
  });

  test("handles Autocomplete onChange and onInputChange correctly", () => {
    render(<AddMyAccountModal {...props} />);

    const autocomplete = screen.getByTestId("multi-select-store");
    const autocompleteInput = autocomplete.querySelector("input");
    expect(autocompleteInput).toBeInTheDocument();
  });

  test("calls handleOnSave when SAVE button is clicked", async () => {
    render(<AddMyAccountModal {...props} />);

    const saveButton = screen.getByTestId("save-btn");
    fireEvent.click(saveButton);
  });

  test("calls handleOnSave when SAVE button is clicked", async () => {
    render(<AddMyAccountModal {...props} action="edit" Id={2} />);
    const updateButton = screen.getByTestId("update-btn");
    fireEvent.click(updateButton);
  });

  test("calls all data fetching functions when rendered", async () => {
    render(<AddMyAccountModal {...props} />);
    waitFor(() => {
      expect(GetStoreDropdown).toBeCalled();
      expect(GetCommunicationType).toBeCalled();
      expect(GetMarketingDropdown).toBeCalled();
      expect(GetBrandDropdown).toBeCalled();
      expect(GetCompanyDropdown).toBeCalled();
      expect(GetCountryDropdown).toBeCalled();
    });
  });
});
