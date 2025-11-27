import axios from "axios";
import { HeaderConfig } from "../../../../host/src/config/headerConfig";
import { AppintmentsUrlConstants } from "../../constants/appointments.url.constants";

import {
  addDoctorSchedule,
  editDoctorSchedule,
  cancelDoctorSchedule,
  getDoctorsSchedules,
  getAllDoctorsByStoreId,
  getAllMasterLookupByType,
  getAllVirtualOpticiansByStoreId,
  getConfigurationByCode,
} from "../doctorScheduler.service";
import {
  AddDoctorScheduleBodyDTO,
  EditDoctorScheduleBodyDTO,
  GetDoctorSechedulesBodyDTO,
} from "../../types/doctorSchedulerSevice.types";
import dayjs from "dayjs";
import { DOCTOR_SCHEDULER_API_DATE_FORMAT } from "../../../../host/src/constants/common.constants";
import { MasterLookUpTypesConstant } from "../../constants/masterLookUpType.constants";

jest.mock("axios");
describe("Doctor Scheduler Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("getDoctorsSchedules", () => {
    test("should make a post request to the authenticated store and load the doctor schedules", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_CLINICAL_SCHEDULE_URL.replace(
          "{0}",
          `${storeId}`
        );
      const requestBodyData: GetDoctorSechedulesBodyDTO = {
        StartDate: dayjs(new Date())
          .set("day", 0)
          .format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        EndDate: dayjs(new Date())
          .set("day", 6)
          .format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
      };

      await getDoctorsSchedules(requestBodyData, storeId);

      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });

  describe("addDoctorSchedule", () => {
    test("should make a post request to add schedule for a doctor", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_CLINICAL_SCHEDULE_URL.replace(
          "{0}",
          `${storeId}`
        );
      const requestBodyData: AddDoctorScheduleBodyDTO = {
        StartDate: "2023-06-24",
        EndDate: "2023-06-24",
        WHStartTime: "8:00",
        WHEndTime: "16:00",
        NWHStartTime: null,
        NWHEndTime: null,
        DoctorId: 2,
        StoreId: 1,
        IsRecurring: 0,
        RecurringPeriodTypeId: 72,
        RecurringPeriodInterval: 1,
        RecurringPeriodDayNumber: 0,
        IsRecurringOnSunday: 0,
        IsRecurringOnMonday: 0,
        IsRecurringOnTuesday: 0,
        IsRecurringOnWednesday: 0,
        IsRecurringOnThursday: 0,
        IsRecurringOnFriday: 0,
        IsRecurringOnSaturday: 0,
        IsDoctorSchedule: 1,
        NoOfOccurrence: 0,
      };

      await addDoctorSchedule(requestBodyData);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });

  describe("editDoctorSchedule", () => {
    test("should make a put request to edit doctor schedules for a doctor", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_CLINICAL_SCHEDULE_URL.replace(
          "{0}",
          `${storeId}`
        );
      const requestBodyData: EditDoctorScheduleBodyDTO = {
        StartDate: "2023-06-24",
        EndDate: "2023-06-24",
        WHStartTime: "8:00",
        WHEndTime: "16:00",
        NWHStartTime: null,
        NWHEndTime: null,
        DoctorId: 2,
        StoreId: 1,
        IsRecurring: 0,
        RecurringPeriodTypeId: 72,
        RecurringPeriodInterval: 1,
        RecurringPeriodDayNumber: 0,
        IsRecurringOnSunday: 0,
        IsRecurringOnMonday: 0,
        IsRecurringOnTuesday: 0,
        IsRecurringOnWednesday: 0,
        IsRecurringOnThursday: 0,
        IsRecurringOnFriday: 0,
        IsRecurringOnSaturday: 0,
        IsDoctorSchedule: 1,
        NoOfOccurrence: 0,
        ClinicalSchWorkDayId: 255,
        IsBatchEdit: false,
      };

      await editDoctorSchedule(requestBodyData);
      expect(axios.put).toHaveBeenCalledTimes(1);
    });
  });

  describe("cancelDoctorSchedule", () => {
    test("should make a delete request to delete a doctor schedule  ", async () => {
      const clinicalSchWorkDayId = 450;
      const isBatchCancel = true;
      const reasonId = 1;

      const expectedUrl =
        AppintmentsUrlConstants.CANCEL_CLINICAL_SCHEDULE_URL.replace(
          "{0}",
          `${clinicalSchWorkDayId}`
        )
          .replace("{1}", `${isBatchCancel}`)
          .replace("{2}", `${reasonId}`);

      await cancelDoctorSchedule(clinicalSchWorkDayId, isBatchCancel, reasonId);
      expect(axios.delete).toHaveBeenCalledTimes(1);
      expect(axios.delete).toHaveBeenLastCalledWith(
        expectedUrl,
        HeaderConfig()
      );
    });
  });

  describe("getAllDoctorsByStoreId", () => {
    test("should make a get request to the authenticated store and load the list of doctors", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_ALL_DOCTORS_BY_STORE_ID.replace(
          "{0}",
          `${storeId}`
        );

      await getAllDoctorsByStoreId(storeId);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getAllVirtualOpticiansByStoreId", () => {
    test("should make a get request to the authenticated store and load the all virtual opticians ", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_ALL_VIRTUAL_OPTICIONS_BY_STORE_ID.replace(
          "{0}",
          `${storeId}`
        );

      await getAllVirtualOpticiansByStoreId(storeId);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getAllVirtualOpticiansByStoreId", () => {
    test("should make a post request to the authenticated store and load the virtual opticians ", async () => {
      const storeId = 1;
      const expectedUrl =
        AppintmentsUrlConstants.GET_ALL_VIRTUAL_OPTICIONS_BY_STORE_ID.replace(
          "{0}",
          `${storeId}`
        );

      await getAllVirtualOpticiansByStoreId(storeId);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getAllMasterLookupByType", () => {
    test("should make get request to load the list of  Look up types", async () => {
      const lookupType =
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_RECURRING_TYPE;
      const expectedUrl =
        AppintmentsUrlConstants.GET_ALL_MASTER_LOOKUP_BY_TYPE.replace(
          "{0}",
          `${lookupType}`
        );

      await getAllMasterLookupByType(lookupType);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("getConfigurationByCode", () => {
    test("should make a get request to load the doctor scheduler configuration ", async () => {
      const code =
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_FUTURE_DAYRESTRICTION;
      const expectedUrl =
        AppintmentsUrlConstants.GET_MASTER_SETUP_CONFIG_BY_CONFIG_CODE.replace(
          "{0}",
          `${code}`
        );

      await getConfigurationByCode(code);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenLastCalledWith(expectedUrl, HeaderConfig());
    });
  });
});
