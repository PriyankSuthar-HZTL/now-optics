import { render } from "@testing-library/react";
import AddInsuranceModal from "../AddInsuranceModal";

describe("renders insurance modal", () => {
  const toggle = jest.fn();
  const isVisible = true;

  it("renders without errors", () => {
    render(<AddInsuranceModal toggle={toggle} isVisible={isVisible} />);
  });
});
