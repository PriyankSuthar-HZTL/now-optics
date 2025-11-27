import { render } from "@testing-library/react";
import dotGreen from "../../../../../assets/Images/icons/dotGreen.svg";

import KeyIndicator from "../KeyIndicator";
import Image from "next/image";

describe("KeyIndictor component testing", () => {
  test("testing KeyIndicator", () => {
    render(
      <KeyIndicator
        label={"Test"}
        icon={<Image src={dotGreen} alt="dot-green" width={14} height={14} />}
      />
    );
  });
});
