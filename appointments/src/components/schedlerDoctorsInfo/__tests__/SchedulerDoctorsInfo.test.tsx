import { render, screen } from "@testing-library/react";
import SchedulerDoctorsInfo from "../SchedulerDoctorsInfo";
import "@testing-library/jest-dom";

describe("SchedulerDoctorsInfo component testing", () => {
  test("testing SchedulerDoctorsInfo", () => {
    render(
      <SchedulerDoctorsInfo
        onSiteDoctorName="Dr. On-Site"
        remoteDoctorName="Dr. Remote"
      />
    );
    const onSiteElement = screen.getByText("Dr. On-Site");
    const onRemoteElement = screen.getByText("Dr. Remote");
    expect(onSiteElement).toBeInTheDocument();
    expect(onRemoteElement).toBeInTheDocument();
  });
});
