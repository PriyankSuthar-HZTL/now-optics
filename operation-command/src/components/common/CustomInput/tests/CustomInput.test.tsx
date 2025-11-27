import { render } from "@testing-library/react";
import CustomInput from "../CustomInput";

describe("CustomInput component testing", () => {
  test("testing CustomInput", () => {
    render(<CustomInput label={"Test"} onChange={jest.fn()} value={""} />);
  });
});
