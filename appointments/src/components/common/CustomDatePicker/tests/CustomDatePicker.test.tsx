import { render } from "@testing-library/react";
import CustomDatePicker from "../CustomDatePicker";

describe("CustomDatePicker component test", () => {
  test("CustomDatePicker test", () => {
    render(
      <CustomDatePicker date={new Date()} dateChangeHandler={jest.fn()} />
    );
  });
});
