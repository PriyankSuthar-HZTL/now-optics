import { render, screen, fireEvent } from "@testing-library/react";
import Options from "../Options";
import { OptionsTestdata } from "../../../../../mock/prescription.mock";
import "@testing-library/jest-dom/extend-expect";

describe("renders prescription options", () => {
  const addDataToGlobal = jest.fn();
  const name = "prescription_type";
  const dummyGlobalSelectedData = {};

  beforeEach(() => {
    render(
      <Options
        data={OptionsTestdata}
        addDataToGlobal={addDataToGlobal}
        name={name}
        globalSelectedData={dummyGlobalSelectedData}
      />
    );
  });

  it("renders the options", () => {
    const option1 = screen.getByText("Option 1");
    expect(option1).toBeInTheDocument();

    const option2 = screen.getByText("Option 2");
    expect(option2).toBeInTheDocument();

    fireEvent.click(option1);

    const radioButton = screen.getAllByTestId("Options-radio-selector")[0];
    fireEvent.click(radioButton);

    const checkbox = screen.getAllByTestId("Options-checkbox")[0];
    fireEvent.click(checkbox);
  });

  it("calls the addDataToGlobal function when an option is selected", () => {
    const option2 = screen.getByText("Option 2");
    fireEvent.click(option2);

    expect(addDataToGlobal).toHaveBeenCalledWith(
      {
        selectedOption: "Option 2",
        selectedRadio: null,
        selectedCheckbox: null,
        price: 30,
        old_price: null,
      },
      "prescription_type"
    );
  });

  test("when globalSelectedData is not empty", () => {
    const globalSelectedData = {
      prescription_type: {
        selectedOption: "one",
        selectedRadio: "two",
        selectedCheckbox: "three",
        price: 100,
        old_price: 150,
      },
    };
    render(
      <Options
        data={OptionsTestdata}
        addDataToGlobal={addDataToGlobal}
        name={name}
        globalSelectedData={globalSelectedData}
      />
    );
  });
});
