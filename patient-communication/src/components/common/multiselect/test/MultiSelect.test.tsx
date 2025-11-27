import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MultiSelect from "../MultiSelect";

// Mock the icons to prevent errors during the test
jest.mock("../../../../../assets/Images/icons/icon-multiselect.svg", () => "");
jest.mock("../../../../../assets/Images/icons/checkbox-pri.svg", () => "");
jest.mock("../../../../../assets/Images/icons/checkBox.svg", () => "");

describe("MultiSelect component", () => {
  const options = [
    { Description: "Option 1", Id: 1, Code: "1" },
    { Description: "Option 2", Id: 2, Code: "2" },
    { Description: "Option 3", Id: 3, Code: "3" },
  ];

  test("renders the component with options", () => {
    const changeHandler = jest.fn();
    render(
      <MultiSelect
        label="Test MultiSelect"
        list={options}
        value={[]}
        changeHandler={changeHandler}
        keyName="testKey"
      />
    );
    const labelElement = screen.getByTestId("label");
    expect(labelElement).toHaveTextContent("Select Options");
  });

  test("triggers the changeHandler when options are selected", () => {
    const changeHandler = jest.fn();
    render(
      <MultiSelect
        label="Test MultiSelect"
        list={options}
        value={[]}
        changeHandler={changeHandler}
        keyName="testKey"
      />
    );
    const autocompleteInputs = screen.getAllByTestId(
      "multi-select"
    ) as HTMLDivElement[];
    autocompleteInputs.forEach((autocomplete, index) => {
      const input = autocomplete.querySelector("input") as HTMLInputElement;
      autocomplete.focus();
      fireEvent.change(input, { target: { value: "Option 1" } });
      fireEvent.keyDown(autocomplete, { key: "ArrowDown" });
      fireEvent.keyDown(autocomplete, { key: "Enter" });
    });
  });

  test("should render all the list items", () => {
    const { getAllByTestId } = render(
      <MultiSelect
        label="Select Options"
        list={options}
        value={[]}
        changeHandler={() => {}}
        keyName="multiSelect"
      />
    );
    const listItems = getAllByTestId("list-of-multi-select");
    expect(listItems.length).toBe(3);
  });

  test("should show selected options with the checked state", () => {
    const selectedOptions = [options[0]]; // Assuming the first option is selected
    const { getByTestId, getByText } = render(
      <MultiSelect
        label="Select Options"
        list={options}
        value={selectedOptions}
        changeHandler={() => {}}
        keyName="options"
      />
    );

    const optionElement = getByTestId("list-of-multi-select");
    const checkbox = optionElement.querySelector(
      "input[type='checkbox']"
    ) as HTMLInputElement;
    expect(checkbox).toBeInTheDocument();
    expect(checkbox.checked).toBe(true);

    const description = getByText(selectedOptions[0].Description);
    expect(description).toBeInTheDocument();
  });
});
