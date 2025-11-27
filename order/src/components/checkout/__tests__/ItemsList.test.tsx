import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ItemsList from "../itemsList/ItemsList";
import "@testing-library/jest-dom/extend-expect";
import { cartDummyTestData } from "../../../mock/cart.mock";

describe("ItemsList", () => {
  it("should render the form fields correctly", () => {
    render(<ItemsList cart={cartDummyTestData} />);
  });

  it("should open the item's prescription detail", () => {
    render(<ItemsList cart={cartDummyTestData} />);
    const arrow = screen.getByTestId("prescription-detail-open");
    fireEvent.click(arrow);

    expect(
      screen.getByTestId("checkout-product-prescription-type")
    ).toBeInTheDocument();
  });
});
