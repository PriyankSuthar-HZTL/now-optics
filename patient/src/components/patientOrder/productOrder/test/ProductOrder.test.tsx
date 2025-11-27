import * as React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import axios from "axios";
import { getProductOrder } from "@/service/patientOrder.service";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import ProductOrder from "../ProductOrder";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("@/service/patientOrder.service", () => ({
  getProductOrder: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 1,
            ProcessedDate: "2023-07-25T09:08:57.7033333",
            StoreNumber: "0001",
            OrderType: "Exam",
            OrderStatus: "OrderShipped",
            Payment: 1.0,
            OrderGroupId: 6,
          },
          {
            Id: 7,
            ProcessedDate: "2023-05-24T02:46:18.68",
            StoreNumber: "0001",
            OrderType: "Contact Lens",
            OrderStatus: null,
            Payment: 1.0,
            OrderGroupId: 5,
          },
          {
            Id: 8,
            ProcessedDate: "2023-07-25T09:08:57.7033333",
            StoreNumber: "0001",
            OrderType: "Exam",
            OrderStatus: "OrderShipped",
            Payment: 1.0,
            OrderGroupId: 6,
          },
          {
            Id: 9,
            ProcessedDate: "2023-07-25T09:08:57.7033333",
            StoreNumber: "0001",
            OrderType: "Spectacle",
            OrderStatus: "OrderShipped",
            Payment: 1.0,
            OrderGroupId: 6,
          },
          {
            Id: 10,
            ProcessedDate: "2023-08-02T11:52:47.4833333",
            StoreNumber: "0001",
            OrderType: "Spectacle",
            OrderStatus: null,
            Payment: 1.0,
            OrderGroupId: 11,
          },
        ],
        CurrentPage: 1,
        PageCount: 6,
        PageSize: 5,
        RowCount: 26,
      },
      SuccessMessage: " Product Order Data Get Successfully ",
    },
  }),
}));
const props = {
  patientId: "2",
  refreshControl: false,
};

describe("Product Order", () => {
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-Id");
    fireEvent.click(column);
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-OrderType");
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
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
    await waitFor(() => {
      expect(getProductOrder).toHaveBeenCalled();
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
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
    expect(getProductOrder).toHaveBeenCalled();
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
        <ProductOrder {...props} />
      </SnackBarProvider>
    );
    waitFor(() => {
      const emptyCell = getByTestId("empty-cell");
      expect(emptyCell).toBeInTheDocument();
    });
  });
});
