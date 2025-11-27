import { render } from "@testing-library/react";
import CustomButton from "../CustomButton";

describe("CustomButton component test", () => {
  test("CustomButton test", () => {
    render(
      <CustomButton clickHandler={jest.fn()} buttonLabel={"Button test"} />
    );
  });
});
