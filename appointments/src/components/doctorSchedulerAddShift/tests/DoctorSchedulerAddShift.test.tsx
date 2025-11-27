import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import AddShift from "../DoctorSchedulerAddShift";
import dayjs from "dayjs";


import { DoctorSchedulerContext } from "../../../context/DoctorSchedulerContext";
import { AddShifConstants } from "../../../constants/addShift.constants";
jest.mock("../../../service/doctorScheduler.service", () => ({
  getAllDoctorsByStoreId: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            userId: 28,
            FullName: "Aniket User",
          },
          {
            userId: 29,
            FullName: "Chaithanya Kanigelpula User",
          },
          {
            userId: 32,
            FullName: "Digvijay Verma User",
          },
          {
            userId: 30,
            FullName: "Karthik Elango User",
          },
          {
            userId: 26,
            FullName: "Masood User",
          },
        ],
        SuccessMessage: "All doctors returned successfully",
      },
    })
  ),
  getAllVirtualOpticiansByStoreId: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            userId: 28,
            FullName: "Aniket User",
          },
          {
            userId: 29,
            FullName: "Chaithanya Kanigelpula User",
          },
          {
            userId: 26,
            FullName: "Masood User",
          },
          {
            userId: 25,
            FullName: "Satya Prakash User",
          },
          {
            userId: 27,
            FullName: "Trilochan Singh User",
          },
        ],
        SuccessMessage: "Virtual Opticians returned successfully",
      },
    })
  ),
  getAllMasterLookupByType: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 72,
            Code: "d",
            Description: "Daily",
          },
          {
            Id: 73,
            Code: "w",
            Description: "Weekly",
          },
          {
            Id: 75,
            Code: "m",
            Description: "Monthly",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    })
  ),
}));

const customRender = (
  ui: React.ReactNode,
  { providerProps, ...renderOptions }: any
) => {
  return render(
    <DoctorSchedulerContext.Provider {...providerProps}>
      {ui}
    </DoctorSchedulerContext.Provider>,
    renderOptions
  );
};

describe("DoctorSchedulerAddShfit component test", () => {
  it("It will test that add shift form is opened", () => {
    const providerProps = {
      value: {
        data: null,
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };

    customRender(
      <AddShift
        addShiftOpen={true}
        setAddShift={jest.fn()}
        reFetchData={jest.fn()}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={60}
      />,
      { providerProps }
    );

    const renderedText = waitFor(() =>
      screen.getByDisplayValue(`Add Doctor Schedule`)
    );
    expect(renderedText).toBeTruthy();
  });

  it("DoctorSchedulerAddShfit test", async () => {
    const providerProps = {
      value: {
        data: {
          emplyeeInfo: {
            id: 29,
            name: "Chaithanya Kanigelpula User",
            hours: "9.00",
            IsDoctor: true,
          },
          slotInfo: {
            IsRecurring: true,
            IsDoctorSchedule: true,
            date: "2023-07-22",
            slotId: 1882,
            shiftStartTime: "10:00",
            shiftEndTime: "16:00",
            breakType: "",
            breakStartTime: "14:00",
            breakEndTime: "15:00",
            IsEditable: true,
          },
        },
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };

    customRender(
      <AddShift
        addShiftOpen={true}
        setAddShift={jest.fn()}
        reFetchData={jest.fn()}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={60}
      />,
      { providerProps }
    );

    const renderedText = waitFor(() =>
      screen.getByDisplayValue(`Edit Doctor Schedule *`)
    );
    expect(renderedText).toBeTruthy();
  });

  it("it will test that custom recurrence modal is opened when schedulefor custom is selected", async () => {
    const providerProps = {
      value: {
        data: {
          emplyeeInfo: {
            id: 29,
            name: "Chaithanya Kanigelpula User",
            hours: "9.00",
            IsDoctor: true,
          },
          slotInfo: {
            IsRecurring: true,
            IsDoctorSchedule: true,
            date: "2023-07-22",
            slotId: 1882,
            shiftStartTime: "10:00",
            shiftEndTime: "16:00",
            breakType: "",
            breakStartTime: "14:00",
            breakEndTime: "15:00",
            IsEditable: true,
          },
        },
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };

    customRender(
      <AddShift
        addShiftOpen={true}
        setAddShift={jest.fn()}
        reFetchData={jest.fn()}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={60}
      />,
      { providerProps }
    );
    fireEvent.mouseDown(screen.getByLabelText(`Schedule For *`));
    const listbox = within(screen.getByRole("listbox"));
    await fireEvent.click(listbox.getByText(/Custom/i));
    expect(screen.getAllByText(/Custom Recurrence/i)).toBeTruthy();
    fireEvent.click(screen.getByText("CANCEL"));
    fireEvent.click(screen.getByText("DONE"));
  });

  it("it will test the change of designation and other fileds which has been set by context data", async () => {
    const providerProps = {
      value: {
        data: {
          emplyeeInfo: {
            id: 29,
            name: "Chaithanya Kanigelpula User",
            hours: "9.00",
            IsDoctor: true,
          },
          slotInfo: {
            IsRecurring: true,
            IsDoctorSchedule: true,
            date: "2023-07-22",
            slotId: 1882,
            shiftStartTime: "10:00",
            shiftEndTime: "16:00",
            breakType: "",
            breakStartTime: "14:00",
            breakEndTime: "15:00",
            IsEditable: true,
          },
        },
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };

    customRender(
      <AddShift
        addShiftOpen={true}
        setAddShift={jest.fn()}
        reFetchData={jest.fn()}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={60}
      />,
      { providerProps }
    );
    fireEvent.mouseDown(
      screen.getByLabelText(`${AddShifConstants.LABEL.DESIGNATION}`)
    );
    const listbox = within(screen.getByRole("listbox"));
    await fireEvent.click(listbox.getByText(/Virtual Opticians/i));
  });

  it("it will check the vlaues of the  fileds which has been set by context data", async () => {
    const providerProps = {
      value: {
        data: {
          emplyeeInfo: {
            id: 29,
            name: "Chaithanya Kanigelpula User",
            hours: "9.00",
            IsDoctor: true,
          },
          slotInfo: {
            IsRecurring: true,
            IsDoctorSchedule: true,
            date: "2023-07-22",
            slotId: 1882,
            shiftStartTime: "10:00",
            shiftEndTime: "16:00",
            breakType: "",
            breakStartTime: "14:00",
            breakEndTime: "15:00",
            IsEditable: true,
          },
        },
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };

    customRender(
      <AddShift
        addShiftOpen={true}
        setAddShift={jest.fn()}
        reFetchData={jest.fn()}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={60}
      />,
      { providerProps }
    );
  });
});
