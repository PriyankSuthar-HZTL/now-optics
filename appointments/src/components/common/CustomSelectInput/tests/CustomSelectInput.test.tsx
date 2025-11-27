import { render } from "@testing-library/react";
import CustomSelectInput from "../CustomSelectInput";

describe("CustomSelectInput component testing", () => {
  test("", () => {
    render(
      <CustomSelectInput items={[]} value={""} onChange={jest.fn()} label="" />
    );
  });
});
