import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import BasicTable from "../BasicTable";
import "@testing-library/jest-dom/extend-expect";
import { act } from "react-dom/test-utils";

describe("BasicTable", () => {
  const handleRequestSortMock = jest.fn();
  const setPageMock = jest.fn();
  const setRowsPerPageMock = jest.fn();

  const columns = [
    { id: "name", label: "Name", sorting: true },
    { id: "age", label: "Age", sorting: true },
  ];

  const rows = [
    { id: 1, name: "Abhisek Mishra", age: 24 },
    { id: 2, name: "Abhiraj Mishra", age: 22 },
  ];

  const props = {
    page: 0,
    setPage: setPageMock,
    rowsPerPage: 10,
    setRowsPerPage: setRowsPerPageMock,
    dataCount: 2,
    handleRequestSort: handleRequestSortMock,
    action: "add",
    actionOnEdit: jest.fn(),
    actionOnDelete: jest.fn(),
  };

  it("renders table headers and rows correctly", () => {
    const { getByText } = render(
      <BasicTable
        columns={columns}
        rows={rows}
        showTableAction={false}
        {...props}
      />
    );

    expect(getByText("Name")).toBeInTheDocument();
    expect(getByText("Age")).toBeInTheDocument();
    expect(getByText("Abhisek Mishra")).toBeInTheDocument();
    expect(getByText("24")).toBeInTheDocument();
    expect(getByText("Abhiraj Mishra")).toBeInTheDocument();
    expect(getByText("22")).toBeInTheDocument();
  });

  it("renders table actions when showTableAction prop is true", () => {
    const { getAllByRole } = render(
      <BasicTable
        columns={columns}
        rows={rows}
        showTableAction={true}
        {...props}
      />
    );

    const buttons = getAllByRole("button");
    expect(buttons).toHaveLength(6);
  });

  it("clicks the button of sorting", () => {
    render(
      <BasicTable
        columns={columns}
        rows={rows}
        showTableAction={false}
        {...props}
      />
    );
    const button1 = screen.getByTestId("sort-click-name");
    const button2 = screen.getByTestId("sort-click-age");
    expect(button1).toBeInTheDocument();
    expect(button2).toBeInTheDocument();
    fireEvent.click(button1);
    fireEvent.click(button2);
  });

  it("clicks the button of edit", () => {
    render(
      <BasicTable
        columns={columns}
        rows={rows}
        showTableAction={true}
        {...props}
      />
    );
    const button1 = screen.getAllByTestId("table-edit-button");
    act(() => {
      fireEvent.click(button1[0]);
    });
    const element = screen.getByTestId("add-new-rule-modal-close-button");
    expect(element).toBeInTheDocument();
  });

  it("clicks the button of delete", () => {
    render(
      <BasicTable
        columns={columns}
        rows={rows}
        showTableAction={true}
        {...props}
      />
    );
    const button1 = screen.getAllByTestId("table-delete-button");
    act(() => {
      fireEvent.click(button1[0]);
    });
    const element = screen.getByTestId("delete-confirm-modal");
    expect(element).toBeInTheDocument();
  });
});
