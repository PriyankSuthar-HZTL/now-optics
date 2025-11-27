
export const ClinicalSchReportConstants = {
  TITLE: "Generate Report",
  LABELS: {
    STORES: "Stores",
    EMPLOYEE_NAME: "Employee Name",
    FROM_DATE: "From Date",
    TO_DATE: "To Date",
  },
  PLACEHOLDERS: {
    STORES: "All Stores",
    EMPLOYEE_NAME: "Select",
  },
  ERRORS: {
    EMPLOYEE_NAME: "Please select a employee",
    FROM_DATE: "Please enter a valid from date",
    TO_DATE: "Please enter a valid to date",
  },
  EXPORT: "EXPORT TO EXCEL",
};

export interface CountDetailHeaderDTO {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string;
}

export const ClinicalSchedulerReportHeader: CountDetailHeaderDTO[] = [
  {
    name: "Store #",
    isSort: false,
    isFilter: false,
    id: "StoreNumber",
    type: "string",
  },
  {
    name: "Doctor Name",
    isSort: false,
    isFilter: false,
    id: "DoctorName",
    type: "string",
  },
  {
    name: "Shift Date",
    isSort: false,
    isFilter: false,
    id: "ShiftDate",
    type: "string",
  },
  {
    name: "Start Time",
    isSort: false,
    isFilter: false,
    id: "FromTime",
    type: "number",
  },
  {
    name: "End Time",
    isSort: false,
    isFilter: false,
    type: "string",
    id: "ToTime",
  },
  {
    name: "Break Start",
    isSort: false,
    isFilter: false,
    id: "BreakStartTime",
    type: "string",
  },
  {
    name: "Break End",
    isSort: false,
    isFilter: false,
    id: "BreakEndTime",
    type: "string",
  },
  {
    name: "Day Of Week",
    isSort: false,
    isFilter: false,
    id: "DayOfWeek",
    type: "string",
  },
];
