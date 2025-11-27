import { render } from "@testing-library/react";
import CustomRecurrence from "../CustomRecurrence";
import dayjs from "dayjs";

describe("CustomRecurrence component test", () => {
  test("CustomRecurrence test", () => {
    const initialDataForRecurrence = {
      IsRecurring: false,
      RecurringPeriodTypeId: 0,
      RecurringPeriodInterval: 0,
      RecurringPeriodDayNumber: 0,
      IsRecurringOnSunday: false,
      IsRecurringOnMonday: false,
      IsRecurringOnTuesday: false,
      IsRecurringOnWednesday: false,
      IsRecurringOnThursday: false,
      IsRecurringOnFriday: false,
      IsRecurringOnSaturday: false,
      NoOfOccurrence: 0,
      StartDate: "",
      EndDate: "",
    };

    render(
      <CustomRecurrence
        openPopOver={true}
        setOpenPopOver={jest.fn()}
        anchorElement={null}
        recurrenceTypes={null}
        setRecurrenceData={jest.fn()}
        updateEndDate={jest.fn()}
        fromDate={dayjs(new Date())}
        toDate={dayjs(new Date())}
        numberOfFutureDaysAllowed={60}
        recurrenceData={initialDataForRecurrence}
      />
    );
  });
});
