import { render, screen, fireEvent } from "@testing-library/react";
import { AlertMessages } from "../AlertMessages";

describe("AlertMessages component test", () => {
  it("AlertMessages render test", () => {
    render(<AlertMessages messageArray={["hello", "all"]} />);
    expect(screen.getByText("hello")).toBeTruthy();
  });

  it("AlertMessages render test", async () => {
    render(<AlertMessages messageArray={["hello", "all"]} />);
    await fireEvent.mouseDown(screen.getByText("See more"));
  });
});
