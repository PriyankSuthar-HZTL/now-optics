import React from "react";
import { render, fireEvent, screen, within } from "@testing-library/react";
import MultiSelect from "../MultiSelect";
import '@testing-library/jest-dom'

describe("MultiSelect", () => {
  const options = [
    { Description: "Option 1", Id: 1, Code: "1" },
    { Description: "Option 2", Id: 2, Code: "2" },
    { Description: "Option 3", Id: 3, Code: "3" },
  ];

  test("renders label correctly", () => {
     render(
      <MultiSelect
        label="Select Options"
        list={options}
        value={[]}
        changeHandler={() => {}}
        keyName="multiSelect"
      />
    );
    const labelElement = screen.getByText("Select Options");
    expect(labelElement).toBeInTheDocument();
  });

  test("selects and changes options correctly", async() => {
    const changeHandlerMock = jest.fn();
    render(
      <MultiSelect
        label="Select Options"
        list={options}
        value={[]}
        changeHandler={changeHandlerMock}
        keyName="multiSelect"
      />
    );
    const autoComplete = screen.getByTestId('multi-select')
    const autoCompleteInput = await within(autoComplete).queryByPlaceholderText('Select')
    // Click on the input to open the dropdown
    fireEvent.mouseDown(autoCompleteInput!);

    // Select the first option
    fireEvent.click(screen.getByText("Option 1"));

    expect(changeHandlerMock).toHaveBeenCalledWith(
      [
        options[0]
      ],
      "multiSelect"
    );
  });
});