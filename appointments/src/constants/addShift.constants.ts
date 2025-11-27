import dayjs from "dayjs";

export const AddShifConstants = {
  ADD_DOCTOR_SCHEDULE: "Add Shift",
  EDIT_DOCTOR_SCHEDULE: "Edit Shift",
  ON_SITE_TIME: "Shift Time",
  BREAK_HOUR: "Break Hour",
  AVAILABILITY: "Availability",
  SAVE: "Save",
  LABEL: {
    DESIGNATION: "Position *",
    NAME: "Employee Name *",
    SCHEDULE_FOR: "Schedule For *",
    FROM_DATE: "From Date *",
    TO_DATE: "To Date *",
    FROM: "From ",
    TO: "To ",
    ADD_BREAK_HOURS: "Exclude Break Hour",
  },
  PLACEHOLDER: {
    STORE: "Select Store",
    DISTRICT: "Select District",
  },
  ERRORS: {
    DESIGNATION: "Please select valid position",
    SELECTED_DOCTOR_ID: "Please select a doctor",
    SCHEDULE_FOR: "Please select a valid option",
    FROM_DATE: "From Date can't be greater than To Date",
    TO_DATE: "To Date should be greater or equal to From Date",
    SHIFT_START: "Shift start time should be less than shift end time",
    SHIFT_END: "Shift end time should be greater than shift start time",
    BREAK_START: "Break start time should be less than break end time",
    BREAK_START_INBETWEEN: "Break start time should be in-between shift time",
    BREAK_END: "Break end time should be greater than break start time",
    BREAK_END_LIMIT_EXCEED:
      "Lunch hour should only be scheduled for a maximum of {0}",
    BREAK_END_INBETWEEN: "Break end time should be in-between shift time",
  },
  TIME_RANGES: { hours: 1, minutes: 15 },
  MIN_TIME: dayjs(new Date())
    .set("hour", 10)
    .set("minute", 0)
    .set("second", 0)
    .set("millisecond", 0),
  MAX_TIME: dayjs(new Date())
    .set("hour", 16)
    .set("minute", 0)
    .set("second", 0)
    .set("millisecond", 0),
  BREAK_START_TIME: dayjs(new Date())
    .set("hour", 14)
    .set("minute", 0)
    .set("second", 0)
    .set("millisecond", 0),
  BREAK_END_TIME: dayjs(new Date())
    .set("hour", 15)
    .set("minute", 0)
    .set("second", 0)
    .set("millisecond", 0),

  SCHEDULE_FOR: [
    {
      value: "do-not-repeat",
      name: "Doesn't repeat",
    },
    {
      value: "custom",
      name: "Custom",
    },
  ],

  DESIGNATIONS: [
    {
      designationId: 1,
      designationName: "Doctor",
    },
    {
      designationId: 2,
      designationName: "Virtual Optician",
    },
  ],
  CUSTOM: "custom",
  NO_REPEAT: "do-not-repeat",
};
