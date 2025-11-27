export const schedulerFields = [
  {
    keyName: "appointmentType",
    label: "Appointment Type",
    isMultiple: true,
    required: true,
  },
  {
    keyName: "appointmentStatus",
    label: "Appointment Status",
    isMultiple: true,
    required: true,
    isDropdown: true,
  },
  {
    keyName: "company",
    label: "Company",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "brand",
    label: "Brand",
    value: "",
    isMultiple: true,
    required: false,
  },
  {
    keyName: "dma",
    label: "DMA",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "state",
    label: "State",
    value: "",
    isMultiple: true,
  },
];

export const initialStateForSmsReminder = [
  {
    SmsContentVariables: [],
    PartialSmsContentVariables: [],
    SmsContent: {
      value: "",
      error: "",
    },
    SmsPartialContent: {
      value: "",
      error: "",
    },
  },
];
