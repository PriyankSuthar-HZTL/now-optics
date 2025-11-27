import { render } from "@testing-library/react";
import DoctorSchedulerTools from "../DoctorSchedulerTools";
import dayjs from "dayjs";

describe("DoctorSchedulerTools component test", () => {
  test("DoctorSchedulerTools test", () => {
    render(
      <DoctorSchedulerTools
        setSearchKey={jest.fn()}
        addShiftModalOpen={true}
        setAddShiftModalOpen={jest.fn()}
        reFetchData={jest.fn()}
        showAddShift={false}
        startDate={dayjs(new Date())}
        noOfFutureDaysAllowed={90}
      />
    );
  });
});
