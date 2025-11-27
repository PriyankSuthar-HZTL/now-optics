import { render } from "@testing-library/react";
import WeekDateRangePicker from "../WeekDateRangePicker";
import dayjs from "dayjs";

describe("WeekDateRangePicker component test", () => {
  test("WeekDateRangePicker test", () => {
    render(
      <WeekDateRangePicker
        startDate={dayjs(new Date())}
        setStartDate={jest.fn}
      />
    );
  });
});
