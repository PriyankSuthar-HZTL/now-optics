import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import PayInformation from "../PayInformation";
import { act } from "react-dom/test-utils";
import "@testing-library/jest-dom/extend-expect";
import { GetAllPayInformationWithGrid } from "../../../../../service/payInformation.service";
import dayjs from "dayjs";

GetAllPayInformationWithGrid;
jest.mock("../../../../../service/payInformation.service", () => ({
  GetAllPayInformationWithGrid: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            StoreNumber: "0001",
            DepartmentName: "MEM",
            PayRate: 10,
            PayRateType: "Hourly",
            BonusRatePerExam: 5,
            BonusExamLimit: 5,
            MrsexamPayRate: 5,
            MrsexamAuditRate: 5,
            MrsexamrateWhenAudited: 5,
            ClexamPayrate: 5,
            StartDate: "",
            Day: "Monday",
          },
        ],
        CurrentPage: 1,
        PageCount: 1,
        PageSize: 10,
        RowCount: 5,
      },
      SuccessMessage: "Patient Communication Data already exists ",
    },
  }),
}));

describe("PayInformation", () => {
  const mockProps = {
    payinformationArray: [],
    setPayinformationArray: jest.fn(),
    doctorId: 107,
  };
  test("renders PayInformation component", () => {
    render(<PayInformation action="add" {...mockProps} />);
    const payInformation = screen.getByTestId("pay-information");
  });
  test("renders the dropdown component", () => {
    render(<PayInformation action="add" {...mockProps} />);
    const button = screen.getByTestId("add-btn");
    act(() => {
      fireEvent.click(button);
    });
    const dropdown = screen.getByTestId("primary-modal-payinformation");
    expect(dropdown).toBeInTheDocument();
  });
  test("calls handlesort ", async () => {
    const { getByTestId } = render(
      <PayInformation action="update" {...mockProps} />
    );
    const column = getByTestId("sort-click-StoreNumber");
    fireEvent.click(column);
  });
  test("close the modal component", () => {
    render(<PayInformation action="add" {...mockProps} />);
    const button = screen.getByTestId("add-btn");
    act(() => {
      fireEvent.click(button);
    });
    const dropdown = screen.getByTestId("primary-modal-payinformation");
    
    
  });
  test("calls the delete action and open the modal", async () => {
    const props = {
      payinformationArray: [
        {
          StoreNumber: "0001",
          DepartmentName: "MEM",
          PayRateType: "HOURLY",
          PayRate: 5,
          BonusRatePerExam: 5,
          BonusExamLimit: 5,
          MrsexamPayRate: 5,
          MrsexamAuditRate: 5,
          MrsexamrateWhenAudited: 5,
          StartDate: dayjs(),
          DayOfWeekName: 5,
          ClexamPayrate: 5,
          Id: 1,
          doctorDeptId: 10,
          payRateTypeId: 12,
          dayOfWeek: 1,
          storeId: 420,
        },
      ],
      setPayinformationArray: jest.fn(),
      doctorId: 107,
    };
    const { getAllByTestId } = render(
      <PayInformation action="add" {...props} />
    );
    const deleteButton = getAllByTestId("table-delete-button");
    act(() => {
      fireEvent.click(deleteButton[0]);
    });
    const element = screen.getByTestId("delete-confirm-modal");
    expect(element).toBeInTheDocument();
  });
  test("calls the update action and open the modal", async () => {
    const props = {
      payinformationArray: [
        {
          StoreNumber: "0001",
          DepartmentName: "MEM",
          PayRateType: "HOURLY",
          PayRate: 5,
          BonusRatePerExam: 5,
          BonusExamLimit: 5,
          MrsexamPayRate: 5,
          MrsexamAuditRate: 5,
          MrsexamrateWhenAudited: 5,
          StartDate: dayjs(),
          DayOfWeekName: 5,
          ClexamPayrate: 5,
          Id: 1,
          doctorDeptId: 10,
          payRateTypeId: 12,
          dayOfWeek: 1,
          storeId: 420,
        },
      ],
      setPayinformationArray: jest.fn(),
      doctorId: 107,
    };
    const { getAllByTestId } = render(
      <PayInformation action="add" {...props} />
    );
    const editBtn = getAllByTestId("table-edit-button");
    act(() => {
      fireEvent.click(editBtn[0]);
    });
    const element = screen.getByTestId("primary-modal-payinformation");
    expect(element).toBeInTheDocument();
  });
});
