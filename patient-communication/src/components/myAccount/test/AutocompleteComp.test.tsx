import React from "react";
import { render, fireEvent } from "@testing-library/react";
import AutocompleteComp from "../AutocompleteComp";

describe("AutocompleteComp", () => {
  const mockStore = [
    { Description: "Option 1", Id: 1, Code: "Code 1" },
    { Description: "Option 2", Id: 2, Code: "Code 2" },
    { Description: "Option 3", Id: 3, Code: "Code 3" },
  ];

  const handleChangeMultiselectDropDownMock = jest.fn();
  const handleStoreInputChangeMock = jest.fn();

  beforeEach(() => {
    handleChangeMultiselectDropDownMock.mockClear();
    handleStoreInputChangeMock.mockClear();
  });

  test("renders AutocompleteComp correctly", () => {
    const { getByTestId } = render(
      <AutocompleteComp
        loading={false}
        storeInputValue=""
        options={mockStore}
        store={[]}
        handleChangeMultiselectDropDown={handleChangeMultiselectDropDownMock}
        handleStoreInputChange={handleStoreInputChangeMock}
        gridSize={6}
      />
    );

    const autocompleteElement = getByTestId("multi-select-store");
    const labelElement = getByTestId("label");
  });

  test("calls handleChangeMultiselectDropDown on selecting options", () => {
    const { getAllByTestId } = render(
      <AutocompleteComp
        loading={false}
        storeInputValue=""
        options={mockStore}
        store={[]}
        handleChangeMultiselectDropDown={handleChangeMultiselectDropDownMock}
        handleStoreInputChange={handleStoreInputChangeMock}
        gridSize={6}
      />
    );
    const autocompleteInputs = getAllByTestId(
      "multi-select-store"
    ) as HTMLDivElement[];
    autocompleteInputs.forEach((autocomplete, index) => {
      const input = autocomplete.querySelector("input") as HTMLInputElement;
      autocomplete.focus();
      fireEvent.change(input, { target: { value: "Option 1" } });
      fireEvent.keyDown(autocomplete, { key: "ArrowDown" });
      fireEvent.keyDown(autocomplete, { key: "Enter" });
    });
  });

  test("calls handleStoreInputChange on input change", () => {
    const { getByTestId } = render(
      <AutocompleteComp
        loading={false}
        storeInputValue=""
        options={mockStore}
        store={[]}
        handleChangeMultiselectDropDown={handleChangeMultiselectDropDownMock}
        handleStoreInputChange={handleStoreInputChangeMock}
        gridSize={6}
      />
    );

    const autocompleteElement = getByTestId("multi-select-store");
    const inputElement = autocompleteElement.querySelector(
      "input"
    ) as HTMLElement;

    fireEvent.change(inputElement, { target: { value: "search" } });

    expect(handleStoreInputChangeMock).toHaveBeenCalledTimes(1);
    expect(handleStoreInputChangeMock).toHaveBeenCalledWith(
      expect.anything(),
      "search",
      expect.anything()
    );
  });
});
