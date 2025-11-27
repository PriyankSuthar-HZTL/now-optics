import { render } from "@testing-library/react";
import SchedulerTabs from "../SchedulerTabs";

describe("SchedulerTabs component testing", () => {
  test("testing SchedulerTabs", () => {
    render(<SchedulerTabs selectedTab={1} handleTabChange={jest.fn()} />);
  });
});
