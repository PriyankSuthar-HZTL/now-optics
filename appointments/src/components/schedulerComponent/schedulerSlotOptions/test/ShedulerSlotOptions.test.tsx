import { render } from "@testing-library/react";
import ShedulerOptionsMenu from "../ShedulerSlotOptions";

describe("ShedulerSlotOptions component testing", () => {
  test("ShedulerSlotOptions test", () => {
    render(
      <ShedulerOptionsMenu open={false} onClose={jest.fn()} anchorEle={null} />
    );
  });
});
