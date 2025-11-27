import axios from "axios";
import { HeaderConfig } from "../../../../host/src/config/headerConfig";
import { AppintmentsUrlConstants } from "../../constants/appointments.url.constants";
import dayjs from "dayjs";
import { DOCTOR_SCHEDULER_API_DATE_FORMAT } from "../../../../host/src/constants/common.constants";
import { getAppointmentDaySummary } from "../appointments.service";

jest.mock("axios");
describe("Doctor Scheduler Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("getAppointmentDaySummary test", () => {
    test("Should make a get request to load Appointment Summary for a particular date", async () => {
      const storeId = 1;
      const dateString = dayjs(new Date()).format(
        DOCTOR_SCHEDULER_API_DATE_FORMAT
      );
      const expectedUrl =
        AppintmentsUrlConstants.GET_APPOINTMENT_DAY_SUMMARY_URL.replace(
          "{0}",
          `${storeId}`
        ).replace("{1}", dateString);

      await getAppointmentDaySummary(storeId, dateString);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });
});
