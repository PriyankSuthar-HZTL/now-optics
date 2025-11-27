export const MasterLookUpTypesConstant = {
  // appointments related master look up types
  SPECIAL_NEED_REASON: "SpecialNeedReason",
  ONSITE_DOCTORS_REQUIRED_REASON: "OnsiteDoctorRequiredReason",

  //   doctor scheduler related master look up types
  CLINICAL_SCHEDULE_RECURRING_TYPE: "ClinicalScheduleRecurringType",
  CLINICAL_SCHEDULE_CANCEL_REASON: "ClinicalScheduleCancelReason",
  CLINICAL_SCHEDULE_FUTURE_DAYRESTRICTION:
    "ClinicalScheduleFutureDayRestriction",
  CLINICAL_SCHEDULE_PAST_DAYRESTRICTION: "ClinicalSchedulePastDayRestriction",
  CLINICAL_SCHEDULE_MAXIMUM_ALLOWED_BREAK_HOUR_MIN:
    "AllowedMaximumLunchTimeForClinicalSchedule",
  APPOINTMENT_STATUS_CATEGORY: "AppointmentStatusCategory",
};

export const AppointmentCancelStatusCode = {
  Id: 5,
  Code: "Canceled",
  Description: "Canceled",
};

export const AppointmentStatusMasterLook = [
  {
    Id: 965,
    Code: "Arrived",
    Description: "Arrived",
  },
  {
    Id: 966,
    Code: "Confirmed",
    Description: "Confirmed",
  },
  {
    Id: 967,
    Code: "InProgress",
    Description: "In Progress",
  },
  {
    Id: 968,
    Code: "Completed",
    Description: "Completed",
  },
  {
    Id: 969,
    Code: "Canceled",
    Description: "Canceled",
  },
  {
    Id: 970,
    Code: "NoShow",
    Description: "No Show",
  },
];
