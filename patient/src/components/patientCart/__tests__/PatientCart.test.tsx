import React from "react";

import { fireEvent, render, waitFor } from "@testing-library/react";

import PatientCart from "../PatientCart";

jest.mock("@/service/notes.service", () => ({
  getCartItems: jest.fn().mockResolvedValue({
    Error: null,
    Result: {
      Results: [
        {
          Id: 9,
          OrderId: 9,
          Store: "0001 test",
          OrderType: "2",
          CreatedOn: "2023-07-25T06:53:49.5657645",
          CartStatus: "Saved",
          BalanceDue: 400,
          ShippingMode: "Direct to Patient Shipping",
          ContainsOrdersCreatedByMRS: false,
        },
        {
          Id: 8,
          OrderId: 8,
          Store: "0001 test",
          OrderType: "2",
          CreatedOn: "2023-07-25T06:51:04.1078231",
          CartStatus: "Abandon",
          BalanceDue: 400,
          ShippingMode: "Direct to Patient Shipping",
          ContainsOrdersCreatedByMRS: false,
        },
        {
          Id: 7,
          OrderId: 7,
          Store: "0001 test",
          OrderType: "2",
          CreatedOn: "2023-07-25T04:52:48.8701485",
          CartStatus: "Abandon",
          BalanceDue: 400,
          ShippingMode: "Direct to Patient Shipping",
          ContainsOrdersCreatedByMRS: false,
        },
        {
          Id: 4,
          OrderId: 4,
          Store: "0001 test",
          OrderType: "1",
          CreatedOn: "2023-06-12T00:00:00",
          CartStatus: "Active",
          BalanceDue: 12,
          ShippingMode: "Active",
          ContainsOrdersCreatedByMRS: false,
        },
      ],
      CurrentPage: 1,
      PageCount: 1,
      PageSize: 5,
      RowCount: 4,
    },
    SuccessMessage: "Cart details returned successfully",
  }),
  deleteCartItem: jest.fn().mockResolvedValue(Promise.resolve()),
}));

describe("testing", () => {
  it("renders without errors", () => {
    render(<PatientCart patientId="2" />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(<PatientCart patientId="2" />);
    const column = getByTestId("sort-click-OrderId");
    fireEvent.click(column);
  });

  it("checks the textfield handle change event", async () => {
    const { getByTestId } = render(<PatientCart patientId="2" />);
    const filterIconClick = getByTestId("filter-icon-OrderId");
    fireEvent.click(filterIconClick);
    waitFor(() => {
      const filterPopover = getByTestId("filter-popover");
      expect(filterPopover).toBeInTheDocument();
    });
  });
});
