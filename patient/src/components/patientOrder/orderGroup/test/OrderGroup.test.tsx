import * as React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import axios from "axios";
import { getOrderGroup } from "@/service/patientOrder.service";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import OrderGroup from "../OrderGroup";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("@/service/patientOrder.service", () => ({
  getOrderGroup: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 8,
            OrderGroupId: 8,
            ProcessedDate: "2023-07-26T07:04:08.0133333",
            StoreNumber: 1,
            OrderType: [],
            OrderStatus: "Processed",
            Payment: "Insurance",
            TotalAmount: 200.99,
            PaidAmount: 125.0,
            RefundAmount: 0.0,
            CancellationStatus: "Partially Cancelled",
            DispenseStatus: "Partially Dispensed",
            IsPaymentDue: true,
            IsContainsInsuredOrder: true,
          },
          {
            Id: 9,
            OrderGroupId: 9,
            ProcessedDate: "2023-07-26T07:07:43.38",
            StoreNumber: 1,
            OrderType: [],
            OrderStatus: "Cancelled",
            Payment: "Insurance",
            TotalAmount: 200.99,
            PaidAmount: 125.0,
            RefundAmount: 0.0,
            CancellationStatus: "Completely Cancelled",
            DispenseStatus: "Partially Dispensed",
            IsPaymentDue: true,
            IsContainsInsuredOrder: true,
          },
          {
            Id: 10,
            OrderGroupId: 10,
            ProcessedDate: "2023-07-26T07:11:42.1833333",
            StoreNumber: 1,
            OrderType: [],
            OrderStatus: "Dispensed",
            Payment: "Insurance",
            TotalAmount: 420.99,
            PaidAmount: 125.0,
            RefundAmount: 0.0,
            CancellationStatus: "Partially Cancelled",
            DispenseStatus: "Completely Dispensed",
            IsPaymentDue: true,
            IsContainsInsuredOrder: true,
          },
        ],
        CurrentPage: 1,
        PageCount: 1,
        PageSize: 5,
        RowCount: 3,
      },
      SuccessMessage: "OrderGroup Data Get Successfully ",
    },
  }),
}));

const props = {
  patientId: "2",
  refreshControl: false,
};

describe("Order Group", () => {
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-Id");
    fireEvent.click(column);
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-Payment");
    fireEvent.click(column);
    fireEvent.click(column);
  });

  it("renders columns without errors", async () => {
    mockedAxios.post.mockResolvedValue({
      data: {
        Result: {
          Results: [
            {
              Id: 12,
              RelatedPatientId: 2,
              Name: "lima",
              Relation: "Spouse",
              Date: "2023-05-04T09:47:52.6978458",
            },
            {
              Id: 13,
              RelatedPatientId: 2,
              Name: "aaa",
              Relation: "Father",
              Date: "2023-05-04T09:47:52.6978458",
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 21,
        },
        SuccessMessage: "Patient Relationship returned Successfully",
      },
    });
    const { getByTestId } = render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
    await waitFor(() => {
      expect(getOrderGroup).toHaveBeenCalled();
    });
    waitFor(() => {
      const relatedPatientId = getByTestId("rowData-relatedPatientId-12");
      expect(relatedPatientId).toBeInTheDocument();
      const name = getByTestId("rowData-name-12");
      expect(name).toBeInTheDocument();
      const relation = getByTestId("rowData-relation-12");
      expect(relation).toBeInTheDocument();
      const date = getByTestId("rowData-date-12");
      expect(date).toBeInTheDocument();
    });
  });

  it("renders for catch block", async () => {
    mockedAxios.post.mockRejectedValue({
      response: {
        data: {
          Error: {
            Message: "Error",
          },
        },
      },
    });
    const { getByTestId } = render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
    expect(getOrderGroup).toHaveBeenCalled();
  });

  it("renders columns without errors empty rows", async () => {
    const emptyRows = 5;
    mockedAxios.post.mockResolvedValue({
      data: {
        Result: {
          Results: [],
          CurrentPage: 0,
          PageCount: 0,
          PageSize: 0,
          RowCount: 0,
        },
        SuccessMessage: null,
      },
    });

    const { getByTestId } = render(
      <SnackBarProvider>
        <OrderGroup {...props} />
      </SnackBarProvider>
    );
    waitFor(() => {
      const emptyCell = getByTestId("empty-cell");
      expect(emptyCell).toBeInTheDocument();
    });
  });
});
