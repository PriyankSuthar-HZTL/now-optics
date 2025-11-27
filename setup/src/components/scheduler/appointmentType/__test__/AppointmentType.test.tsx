import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AppointmentTypeTable from "../AppointmentTypeTable";
import { GetAllRolesGrid } from "../../../../service/setup.service";
import { act } from "react-dom/test-utils";
import {
  appointmentTypeHeader,
  schedulerTab,
} from "@/constants/scheduler.constant";
import { GetAllSchedulerAppointmentTypes } from "@/service/scheduler.service";
import { appointmentTypeMock } from "@/mocks/scheduler.mock";

jest.mock("../../../../service/scheduler.service", () => ({
  GetAllSchedulerAppointmentTypes: jest.fn(),
}));

(GetAllSchedulerAppointmentTypes as jest.Mock).mockResolvedValue({
  data: appointmentTypeMock,
});

describe("Appointment Type", () => {
  test("renders the component correctly", async () => {
    await act(() =>
      render(
        <AppointmentTypeTable
          tab={schedulerTab[0].tabLabel}
          tabHeader={appointmentTypeHeader[0]}
        />
      )
    );
  });

  test("Add appointment type modal open", async () => {
    await act(() =>
      render(
        <AppointmentTypeTable
          tab={schedulerTab[0].tabLabel}
          tabHeader={appointmentTypeHeader[0]}
        />
      )
    );

    const openAddUserRoleButton = screen.queryByTestId(
      "add-appointment-type-modal-open-button"
    );

    fireEvent.click(openAddUserRoleButton!);
  });

  test("Should sort appointment type table", async () => {
    await act(() =>
      render(
        <AppointmentTypeTable
          tab={schedulerTab[0].tabLabel}
          tabHeader={appointmentTypeHeader[0]}
        />
      )
    );
    const sortBtn = screen.queryAllByTestId("sort-click");
    fireEvent.click(sortBtn[0]);
    expect(GetAllRolesGrid).toHaveBeenCalled();
  });
});

// TODO - will add more test cases
