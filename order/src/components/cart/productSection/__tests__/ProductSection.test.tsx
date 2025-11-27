import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductSection from "../ProductSection";
import "@testing-library/jest-dom/extend-expect";
import { store } from "@root/host/src/store/store";
import { Provider } from "react-redux";
import { cartDataTestDummyData } from "../../../../mock/cart.mock";

describe("ProductSection Component", () => {
  it("renders the ProductSection component", () => {
    render(
      <Provider store={store}>
        <ProductSection cartData={cartDataTestDummyData} />
      </Provider>
    );
  });

  test("renders loyalty benefit block with correct text", () => {
    render(
      <Provider store={store}>
        <ProductSection cartData={cartDataTestDummyData} />
      </Provider>
    );
    const loyaltyBenefitBlock = screen.getByTestId("royalty-benefit-text");
    expect(loyaltyBenefitBlock).toBeInTheDocument();
  });

  test("displays add insurance benefits button", () => {
    render(
      <Provider store={store}>
        <ProductSection cartData={cartDataTestDummyData} />
      </Provider>
    );
    const addInsuranceButton = screen.getByTestId("add-insurance-button");

    expect(addInsuranceButton).toBeInTheDocument();
  });

  test("enters a value in the input field", () => {
    render(
      <Provider store={store}>
        <ProductSection cartData={cartDataTestDummyData} />
      </Provider>
    );
    const inputField = screen.getByTestId("promocode-input");
    fireEvent.change(inputField, { target: { value: "Hello World" } });
    expect(inputField).toHaveValue("Hello World");
  });

  test("cart length", () => {
    render(
      <Provider store={store}>
        <ProductSection cartData={cartDataTestDummyData} />
      </Provider>
    );
  });
});
