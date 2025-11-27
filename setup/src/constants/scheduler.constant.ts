import dayjs from "dayjs";

export const AppointmentTypeTableHeader = [
  {
    id: "name",
    name: "Name",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 450,
  },
  {
    id: "bgColor",
    name: "Background Color",
    isSort: false,
    isFilter: false,
    type: "number",
    width: 250,
  },
  {
    id: "IsVisibleOnWebScheduler",
    name: "Visible On Web Scheduler",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 300,
  },
  {
    id: "IsNonEyeExamType",
    name: "Is Non Eye Exam Type",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 300,
  },
  {
    id: "StoreExamRoomTypes",
    name: "Lane Type",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 200,
  },
  {
    id: "SequenceNumber",
    name: "Sequence",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 200,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const AppointmentStatusTableHeader = [
  {
    id: "Name",
    name: "Appointment Status",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 450,
  },
  {
    id: "CanBeChangedByPatient",
    name: "Can Be Changed By Patient",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 300,
  },
  {
    id: "CanBeChangedByUser",
    name: "Can Be Changed By Store User",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 200,
  },
  {
    id: "CanBeChangedByCallCenterUser",
    name: "Can Be Changed By Call Center User",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 200,
  },
  {
    id: "IsManualStatus",
    name: "Is Manual Status",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 200,
  },
  {
    id: "Category",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 200,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const WorkingHourTableHeader = [
  {
    id: "CompanyCategories",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 200,
  },
  {
    id: "Stores",
    name: "Store",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 200,
  },
  {
    id: "StartDate",
    name: "From Date",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "EndDate",
    name: "To Date",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "StartTime",
    name: "Start Time",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "EndTime",
    name: "End Time",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "IsRecurring",
    name: "Is Recurring",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 200,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const NonWorkingHourTableHeader = [
  {
    id: "Name",
    name: "Name",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 200,
  },
  {
    id: "StartDate",
    name: "From Date",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "EndDate",
    name: "To Date",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "StartTime",
    name: "Start Time",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "EndTime",
    name: "End Time",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "FullDay",
    name: "Full Day",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: 200,
  },
  {
    id: "Company",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: 200,
  },
  {
    id: "Store",
    name: "Store",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: 200,
  },
  {
    id: "LaneType",
    name: "Lane Type",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: 200,
  },
  {
    id: "NoOfLanesToClose",
    name: "No of Lane Closed",
    isSort: false,
    isFilter: false,
    type: "boolean",
    width: 200,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const DoubleBookingRulesTableHeader = [
  {
    id: "SchedulerType",
    name: "Scheduler Type",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 200,
  },
  {
    id: "DoubleBookingAllowed",
    name: "Booking Allowed",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "StopOrAlertMessage",
    name: "Stop/Alert",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "SameDayRuleTimeInMinutes",
    name: "Same Day Rule Time (mins)",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "FromDate",
    name: "Start Date",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "ToDate",
    name: "End Date",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "StartTime",
    name: "Start Time",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "EndTime",
    name: "End Time",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "ErrorMessage",
    name: "Error Message",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 200,
  },
  {
    id: "StoreExamRoomType",
    name: "Lanes",
    isSort: false,
    isFilter: true,
    type: "string",
    width: 150,
  },
  {
    id: "Stores",
    name: "Stores",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "CompanyCategories",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const AgeRegistrationRulesTableHeader = [
  {
    id: "StoreExamRoomType",
    name: "Lane Type",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 100,
  },
  {
    id: "AppointmentTypes",
    name: "Appointment Type",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 150,
  },
  {
    id: "MinimumAge",
    name: "Minimum Age",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 100,
  },
  {
    id: "MaximumAge",
    name: "Maximum Age",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 100,
  },
  {
    id: "Stores",
    name: "Stores",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "States",
    name: "States",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "CompanyCategories",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "DisplayNote",
    name: "Display Notes",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 250,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const GeneralSettingsTableHeader = [
  {
    id: "CompanyCategories",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "Stores",
    name: "Store",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "WebBookingDefaultStoreExamRoomType",
    name: "Default Store Lane",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 130,
  },
  {
    id: "TimeslotInterval",
    name: "Time Interval",
    isSort: true,
    isFilter: true,
    type: "number",
    width: 100,
  },
  {
    id: "OpeningThresholdTime",
    name: "Opening Threshold Time",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 130,
  },
  {
    id: "ClosingThresholdTime",
    name: "Closing Threshold Time",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 130,
  },
  {
    id: "LastDoubleBookingTime",
    name: "Last Double Booking Time",
    isSort: true,
    isFilter: false,
    type: "string",
    width: 130,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const schedulerHeaders = [
  AppointmentTypeTableHeader,
  AppointmentStatusTableHeader,
  WorkingHourTableHeader,
  NonWorkingHourTableHeader,
  [],
  DoubleBookingRulesTableHeader,
  AgeRegistrationRulesTableHeader,
  GeneralSettingsTableHeader,
];

export const schedulerTab = [
  {
    tabLabel: "Appointment Type",
    tabIndex: 0,
    permissionKey: "appointmentTypeTab",
  },
  {
    tabLabel: "Appointment Status",
    tabIndex: 1,
    permissionKey: "appointmentStatusTab",
  },
  {
    tabLabel: "Working Hours",
    tabIndex: 2,
    permissionKey: "workingHourTab",
  },
  {
    tabLabel: "Non Working Hours",
    tabIndex: 3,
    permissionKey: "nonWorkingHourTab",
  },
  {
    tabLabel: "Scheduler Notes",
    tabIndex: 4,
    permissionKey: "schedularNotesTabFull",
  },
  {
    tabLabel: "Double Booking Rules",
    tabIndex: 5,
    permissionKey: "doubleBookingRuleTab",
  },
  {
    tabLabel: "Age Restriction Rules",
    tabIndex: 6,
    permissionKey: "ageRestrictionRuleTab",
  },
  {
    tabLabel: "General Settings",
    tabIndex: 7,
    permissionKey: "generalSettingsTab",
  },
];

export const SchedularNotesHeader = [
  {
    id: "SchedulerStoreNoteCategory",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 100,
  },
  {
    id: "Note",
    name: "Note",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "StartDate",
    name: "Start Date",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 100,
  },
  {
    id: "EndDate",
    name: "End Date",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 100,
  },
  {
    id: "CompanyCategories",
    name: "Company",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "StoreBrands",
    name: "Brand",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "States",
    name: "State",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "Districts",
    name: "District",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "Stores",
    name: "Store",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const CategoriesHeader = [
  {
    id: "Name",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "BackgroundColor",
    name: "Background Color",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 300,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 50,
  },
];

export const schedularNotesHeaders = [SchedularNotesHeader, CategoriesHeader];

export const schedularNotesTab = [
  {
    tabLabel: "Scheduler Notes",
    tabIndex: 0,
  },
  {
    tabLabel: "Categories",
    tabIndex: 1,
  },
];

export const MESSAGES = {
  DELETE_APPOINTMENT_TYPE:
    "Are you sure you want to delete this appointment type?",
  ARCHIVE_APPOINTMENT_TYPE:
    "Are you sure you want to activate this appointment type?",
  DELETE_SCHEDULER_NOTES:
    "Are you sure you want to delete this scheduler notes?",
  ARCHIVE_SCHEDULER_NOTES:
    "Are you sure you want to activate this scheduler notes?",
  DELETE_SCHEDULER_NOTES_CATEGORY:
    "Are you sure you want to delete this category?",
  ARCHIVE_SCHEDULER_NOTES_CATEGORY:
    "Are you sure you want to activate this category?",
  DELETE_DOUBLE_BOOKING_RULES:
    "Are you sure you want to delete this double booking rule?",
  ARCHIVE_DOUBLE_BOOKING_RULES:
    "Are you sure You want to activate double booking rule?",
  DELETE_AGE_RESTRICTION_RULES:
    "Are you sure you want to delete this age restriction rule?",
  ARCHIVE_AGE_RESTRICTION_RULES:
    "Are you sure You want to activate age restriction rule?",
  DELETE_GENERAL_SETTINGS:
    "Are you sure you want to delete this general setting?",
  ARCHIVE_GENERAL_SETTINGS:
    "Are you sure you want to activate general setting?",
  DELETE_WORKING_HOURS: "Are you sure you want to delete this working hours?",
  ARCHIVE_WORKING_HOURS: "Are you sure you want to activate working hours?",
  DELETE_NON_WORKING_HOURS:
    "Are you sure you want to delete this non working hours?",
  ARCHIVE_NON_WORKING_HOURS:
    "Are you sure you want to activate non working hours?",
};

export const SCHEDULAR_FORM_VALIDATION_MESSAGE = {
  DOUBLE_BOOKING_RULE: {
    STARTDATE: "Please enter valid start date",
    ENDDATE: "Please enter valid end date",
    COMPANY_CATEGORY_ID: "Please select companies",
    FORMDATE_REQUIRED: "Please enter start date",
    STOP_ALERT_MESSAGE: "Please enter message to display for stop/alert",
    SHOULD_STOP_NOT_ALERT: "Please select should stop or alert",
    DOUBLE_BOOKING_RULE_ALLOWED: "Please enter number of booking allowed",
    SCHEDULAR_TYPE_ID: "Please select scheduler type id",
    OPTIONAL_STORE_MESSAGE: "Either store or company is required",
    OPTIONAL_COMPANY_MESSAGE: "Either company or store  is required",
    LANE_TYPE: "Please select lane type",
  },
  AGE_REGISTRATION_RULE: {
    LANE_TYPE: "Please select lane type",
    APPOINTMENT_TYPE: "Please select appointment types",
    MAXIMUM_AGE: "Please select maximum age",
    MAXIMUM_AGE_INVALID: "Maximum age must be greater than minimum",
    MINIMUM_AGE: "Minimum age must be less than maximum",
    MINIMUM_AGE_INVALID: "Minimum age must be less than maximum",
    COMPANY: "Please select company",
    OPTIONAL_MIN_AGE_MESSAGE: "Either minimum age or maximum age is required",
    OPTIONAL_MAX_AGE_MESSAGE: "Either maximum age or minimum  is required",
    OPTIONAL_STATE_MESSAGE: "Either state, store or company is required",
    OPTIONAL_COMPANY_MESSAGE: "Either company, store or state  is required",
    OPTIONAL_STORE_MESSAGE: "Either store, company or state is required",
  },
  APPOINTMENT_TYPE: {
    NAME: "Please enter name",
    NAME_MAX_LENGTH: "Please enter name less than 50",
    VALID_NAME: "Please enter valid name",
    LANE_TYPE: "Please enter lane type",
    SEQUENCE_NUMBER_INVALID: "Please enter valid sequence",
    SEQUENCE_NUMBER: "Please enter sequence",
    SEQUENCE_NUMBER_MAX_LENGTH: "Please enter sequence less than 255",
  },
  GENERAL_SETTINGS: {
    STORE: "Please select stores",
    COMPANY: "Please select companies",
    LANE: "Please select default store lane",
    TIME_INTERVAL_MINUTES: "Please select time interval minutes",
    THRESHOLD_TIME_HOUR: "Please select threshold time hour",
    THRESHOLD_TIME_MINUTES: "Please select threshold time minutes",
    LAST_DOUBLE_BOOKING_HOUR: "Please select last double booking time hour",
    LAST_DOUBLE_BOOKING_MINUTES:
      "Please select last double booking time minutes",
    OPTIONAL_STORE_MESSAGE: "Either store or company is required",
    OPTIONAL_COMPANY_MESSAGE: "Either company or store  is required",
  },
  SCHEDULER_NOTES: {
    CATEGORY: "Please select category",
    COMPANY: "Please select companies",
    NOTES: "Please enter note",
    OPTIONAL_STORE_MESSAGE:
      "Either store or company, state, brand, district is required",
    OPTIONAL_COMPANY_MESSAGE:
      "Either company or store, state, brand, district  is required",
    OPTIONAL_STATE_MESSAGE:
      "Either state or company, store, brand, district is required",
    OPTIONAL_BRAND_MESSAGE:
      "Either brand or company, store, district, state  is required",
    OPTIONAL_DISTRICT_MESSAGE:
      "Either district or company, store, state, district is required",
  },
  CATEGORY: {
    NOTE: "Please enter category name",
  },
  WORKING_HOUR_RULE: {
    START_DATE: "Please select valid start date",
    END_DATE: "Please select valid end date",
    COMPANY_CATEGORY_ID: "Please select companies",
    FORM_DATE_REQUIRED: "Please select start date",
    START_HOUR_REQUIRED: "Please select valid time",
    START_HOUR_INVALID: "Please select start time less than end time",
    END_HOUR_REQUIRED: "Please select valid time",
    END_HOUR_INVALID: "Please select end time greater than start time",
    START_MIN: "Please select start minute",
    END_MIN: "Please select end minute",
    PRE_DATE_ERROR:
      "Please select start date greater than or equal to current date",
    END_DATE_ERROR: "Please select end date greater than start date",
  },
  NON_WORKING_HOUR_RULE: {
    NAME: "Please enter name",
    LANE_TYPE: "Please select lane type",
  },
};

export const CustomRecurrenceConstants = {
  CUSTOM_RECURRENCE: "Custom Recurrence",
  REPEAT_EVERY: "Repeat every",

  REPEAT_ON: "Repeat on",
  ON: "On",
  NO_OF_OCURRENCE: "No. of recurrence",
  CANCEL: "CANCEL",
  DONE: "DONE",
  ENDS: "Ends",
  NO_OF_RECURRENCE_MAX: 255,
  NO_OF_RECURRENCE_MIN: 1,
  REPEAT_EVERY_MIN: 1,
  REPEAT_EVERY_MAX: 255,
  WEEKLY: {
    Id: 73,
    Code: "w",
    Description: "Weekly",
  },
  MONTHLY: {
    Id: 75,
    Code: "m",
    Description: "Monthly",
  },
  DAILY: {
    Id: 72,
    Code: "d",
    Description: "Daily",
  },
  CUSTOM: {
    Id: 76,
    Code: "c",
    Description: "Custom",
  },
  YEARLY: {
    Id: 945,
    Code: "y",
    Description: "Yearly",
  },

  WEEK_DAYS_OPTIONS: [
    {
      id: 1,
      name: "Sunday",
    },
    {
      id: 2,
      name: "Monday",
    },
    {
      id: 3,
      name: "Tuesday",
    },

    {
      id: 4,
      name: "Wednesday",
    },
    {
      id: 5,
      name: "Thursday",
    },
    {
      id: 6,
      name: "Friday",
    },
    {
      id: 7,
      name: "Saturday",
    },
  ],
  SUNDAY: "Sunday",
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",

  ENDS_ON_VALUE_DATE: "date",
  ENDS_ON_VALUE_RECURRENCE: "recurrence",
};

export const AddWorkingHourConstants = {
  ADD_WORKING_HOUR: "Add Working Hours",
  EDIT_WORKING_HOUR: "Edit Working Hours",
  ON_SITE_TIME: "On-Site Time",
  BREAK_HOUR: "Break Hour",
  SAVE: "Save",
  LABEL: {
    DESIGNATION: "Designation *",
    NAME: "Name *",
    FREQUENCY: "Frequency *",
    FROM_DATE: "From Date *",
    TO_DATE: "To Date *",
    FROM: "From ",
    TO: "To ",
    ADD_BREAK_HOURS: "Exclude Break Hour",
  },
  PLACEHOLDER: {},
  ERRORS: {
    DESIGNATION: "Please select valid designation",
    SELECTED_DOCTOR_ID: "Please select a doctor",
    SCHEDULE_FOR: "Please select a valid option",
    FROM_DATE: "From Date can't be greater than To Date",
    TO_DATE: "To Date should be greater or equal to From Date",
    SHIFT_START: "Shift start time should be less than shift end time",
    SHIFT_END: "Shift end time should be greater than shift start time",
    BREAK_START: "Break start time should be less than break end time",
    BREAK_START_INBETWEEN: "Break start time should be in-between shift time",
    BREAK_END: "Break end time should be greater than break start time",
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
      designationName: "Virtual Opticians",
    },
  ],
  CUSTOM: "custom",
  NO_REPEAT: "do-not-repeat",
};

export const MasterLookUpTypesConstant = {
  // appointments related master look up types
  SPECIAL_NEED_REASON: "SpecialNeedReason",
  ONSITE_DOCTORS_REQUIRED_REASON: "OnsiteDoctorRequiredReason",

  //   doctor scheduler related master look up types
  CLINICAL_SCHEDULE_RECURRING_TYPE: "ClinicalScheduleRecurringType",
  CLINICAL_SCHEDULE_CANCEL_REASON: "ClinicalScheduleCancelReason",
  CLINICAL_SCHEDULE_FUTURE_DAY_RESTRICTION:
    "ClinicalScheduleFutureDayRestriction",
  APPOINTMENT_STATUS_CATEGORY: "AppointmentStatusCategory",

  // non working hours related master look up types
  NON_WORKING_HOUR_RECURRING_TYPE: "NonWorkingHourRecurringType",
};
