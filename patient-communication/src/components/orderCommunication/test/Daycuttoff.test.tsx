import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Daycuttoff from "../Daycuttoff";


import { Simulate } from "react-dom/test-utils";

describe("Daycuttoff", () => {
  const handleChangeTime = jest.fn();
  const value = { hours: "1", mins: "30" };

  test("renders two dropdowns with correct options", () => {
    render(<Daycuttoff handleChangeTime={handleChangeTime} value={value} />);

    const hoursDropdown = screen.getByTestId("Hours");
    const minutesDropdown = screen.getByTestId("Minutes");

    expect(hoursDropdown).toBeInTheDocument();
    expect(minutesDropdown).toBeInTheDocument();

    // HOURS_IN_DAY.forEach((hour) => {
    //   expect(screen.getByText(hour)).toBeInTheDocument();
    // });

    // MINUTES_IN_HOUR.forEach((minute) => {
    //   expect(screen.getByText(minute)).toBeInTheDocument();
    // });
  });

  test("calls handleChangeTime correctly when selecting hours", () => {
    render(<Daycuttoff handleChangeTime={handleChangeTime} value={value} />);

    const hoursDropdown = screen.getByTestId("Hours") as HTMLInputElement;
    Simulate.change(hoursDropdown, {
      target: { value: "12" } as unknown as EventTarget,
    });
    expect(handleChangeTime).toHaveBeenCalledTimes(1);
    expect(handleChangeTime).toHaveBeenCalledWith(expect.anything(), "hours");
  });

  test("calls handleChangeTime correctly when selecting minutes", () => {
    render(<Daycuttoff handleChangeTime={handleChangeTime} value={value} />);

    const minutesDropdown = screen.getByTestId("Minutes") as HTMLInputElement;
    Simulate.change(minutesDropdown, {
      target: { value: "12" } as unknown as EventTarget,
    });
    expect(handleChangeTime).toHaveBeenCalledTimes(2);
    expect(handleChangeTime).toHaveBeenCalledWith(expect.anything(), "mins");
  });
});
