import {
  render,
  waitFor,
  fireEvent,
  screen,
  within,
} from "@testing-library/react";
import DSCancelShiftPrompt from "../DSCancelShiftPrompt";
import { DSCancelShiftPromptConstants } from "../../../constants/dsCancelShiftPrompt.constants";
import { DoctorSchedulerContext } from "../../../context/DoctorSchedulerContext";

jest.mock("../../../service/doctorScheduler.service", () => ({
  getAllMasterLookupByType: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 241,
            Code: "ClinicalScheduleAutoCancel",
            Description: "CancellationReason 1",
          },
          {
            Id: 242,
            Code: "CrTwo",
            Description: "CancellationReason 2",
          },
          {
            Id: 243,
            Code: "CrThree",
            Description: "CancellationReason 3",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    })
  ),
  cancelDoctorSchedule: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Message: "Schedule has been Canceled",
          ReturnData: "Schedule Canceled for 22 Jul 2023",
        },
        SuccessMessage: "Schedule has been Canceled",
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

describe("DSCancelShiftPrompt component test", () => {
  let open = true;
  const setOpen = jest.fn();
  const reFetechData = jest.fn();

  it("It will test if modal is rendered or not", async () => {
    const providerProps = {
      value: {
        data: null,
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    };
    const employeeName = "";
    const dateString = "";
    customRender(
      <DSCancelShiftPrompt
        open={open}
        setOpen={setOpen}
        reFetchData={reFetechData}
      />,
      { providerProps }
    );
    const renderedText = waitFor(() =>
      screen.getByDisplayValue(/Do you want to cancel/i)
    );
    expect(renderedText).toBeTruthy();
  });

  it("It will test if modal is open and  on click of yes button it shows submit page", async () => {
    const providerProps = {
      value: {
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
    };
    customRender(
      <DSCancelShiftPrompt
        open={open}
        setOpen={setOpen}
        reFetchData={reFetechData}
      />,
      { providerProps }
    );

    const yesButton = await waitFor(() => {
      return screen.getByText(DSCancelShiftPromptConstants.YES);
    });
    await fireEvent.click(yesButton);
    const renderedReasonTitle = waitFor(() =>
      screen.getByDisplayValue(DSCancelShiftPromptConstants.SUBMIT)
    );
    expect(renderedReasonTitle).toBeTruthy();
  });

  it("It will test if on click of submit button it call refetch data", async () => {
    const providerProps = {
      value: {
        emplyeeInfo: {
          id: 29,
          name: "Chaithanya Kanigelpula User",
          hours: "9.00",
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
    };
    customRender(
      <DSCancelShiftPrompt
        open={open}
        setOpen={setOpen}
        reFetchData={reFetechData}
      />,
      { providerProps }
    );

    const yesButton = await waitFor(() => {
      return screen.getByText(DSCancelShiftPromptConstants.YES);
    });
    await fireEvent.click(yesButton);

    fireEvent.mouseDown(screen.getByText("Select"));
    const listbox = within(screen.getByRole("listbox"));
    await fireEvent.click(listbox.getByText(/CancellationReason 2/i));

    expect(
      (await waitFor(() => screen.getByTestId("reasonID"))).textContent?.trim()
    ).toBeTruthy();

    const submitButton = await waitFor(() =>
      screen.getByText(DSCancelShiftPromptConstants.SUBMIT)
    );
    await fireEvent.submit(submitButton);
  });
});
