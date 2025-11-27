export interface GetDoctorSechedulesBodyDTO {
  StartDate: string;
  EndDate: string;
  IsVoSchedule: boolean;
}

export interface AddDoctorScheduleBodyDTO {
  StartDate: string;
  EndDate: string;
  WHStartTime: string;
  WHEndTime: string;
  NWHStartTime?: string | null;
  NWHEndTime?: string | null;
  DoctorId: number;
  StoreId: number;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number;
  NoOfOccurrence: number;
  IsRecurring: number;
  IsRecurringOnSunday: number;
  IsRecurringOnMonday: number;
  IsRecurringOnTuesday: number;
  IsRecurringOnWednesday: number;
  IsRecurringOnThursday: number;
  IsRecurringOnFriday: number;
  IsRecurringOnSaturday: number;
  IsDoctorSchedule: number;
  StoreIds: number[] | null;
  DistrictIds: number[] | null;
}

export interface EditDoctorScheduleBodyDTO {
  StartDate: string;
  EndDate: string;
  WHStartTime: string;
  WHEndTime: string;
  NWHStartTime?: string | null;
  NWHEndTime?: string | null;
  DoctorId: number;
  StoreId: number;
  IsRecurring: number;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number;
  IsRecurringOnSunday: number;
  IsRecurringOnMonday: number;
  IsRecurringOnTuesday: number;
  IsRecurringOnWednesday: number;
  IsRecurringOnThursday: number;
  IsRecurringOnFriday: number;
  IsRecurringOnSaturday: number;
  IsDoctorSchedule: number;
  ClinicalSchWorkDayId: number;
  NoOfOccurrence: number;
  IsBatchEdit: boolean;
  StoreIds: number[] | null;
  DistrictIds: number[] | null;
}

// Doctor schedules type;

export interface DoctorSchedulesResponseDTO {
  Error: ErrorDTO;
  Result: SchedulesListDTO[];
  SuccessMessage: string;
}

export interface SchedulesListDTO {
  EmployeeId: number;
  Id: number;
  TotalMinutes: number;
  EmployeeName: string;
  IsDoctor: boolean;
  ScheduleDateDetail: ScheduleDateDetailDTO[];
}

export interface VoStoreAvailabilityDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface VoDistrictAvailabilityDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface ScheduleDateDetailDTO {
  ScheduleDate: string;
  IsDoctorSchedule: boolean;
  IsRecurring: boolean;
  TimeSlots: TimeSlotDTO[];
  RecurringPeriodTypeId: number;
  RecurringPeriodDayNumber: number;
  RecurringPeriodInterval: number;
  IsRecurringOnSaturday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnSunday: boolean;
  StartDate: string;
  EndDate: string;
  NoOfOccurrence: number;
  MonthlyRecurrenceFrequency: number;
  VoStoreAvailability: VoStoreAvailabilityDTO[] | null;
  VoDistrictAvailability: VoDistrictAvailabilityDTO[] | null;
}

export interface TimeSlotDTO {
  Id: number;
  WhStartTime: string;
  WhEndTime: string;
  NwhStartTime: string;
  NwhEndTime: string;
  IsEditable: boolean;
  IsCancelable: boolean;
  ClinicalScheduleId: number | null;
}

export interface DoctorsListResponseDTO {
  Error: ErrorDTO;
  Result: DoctorListItemDTO[];
  SuccessMessage: string;
}

export interface DoctorListItemDTO {
  userId: number | string;
  FullName: string;
}

export interface ClinicalScheduleRecurringTypeResponseDTO {
  Error: ErrorDTO;
  Result: MasterLookUpResultDTO[];
  SuccessMessage: string;
}

export interface MasterLookUpResultDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface ErrorDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}

export interface GetConfigByCodeResponseDTO {
  Error: ErrorDTO;
  Result: string;
  SuccessMessage: string;
}

export interface SaveScheduleResponseDTO {
  Error: ErrorDTO;
  Result: SaveScheduleResultDTO;
  SuccessMessage: string;
}

export interface SaveScheduleResultDTO {
  IsAllSuccess: boolean;
  Responses: ResponseByDateDTO[];
}

export interface ResponseByDateDTO {
  Message: string;
  WorkDate?: string | null;
  WorkStartTime: any;
  WorkEndTime: any;
}

export interface CancelSchedulePayloadDTO {
  clinicalSchWorkDayId: number;
  isBatchCancel: boolean;
  cancelReasonId: number;
  storeIds?: number[];
  districtIds?: number[];
  isVoSchedule: boolean;
  clinicalScheduleId: number;
}

export interface CancelScheduleResponseDTO {
  Error: CancelScheduleResponseErrorDTO;
  Result: CancelScheduleResponseResultDTO;
  SuccessMessage: any;
}

export interface CancelScheduleResponseErrorDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}

export interface CancelScheduleResponseResultDTO {
  Message: string;
  ReturnData: string;
}

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
}

export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}

export interface GetStoresForDoctorsVoResDTO {
  Error: ErrorDTO;
  Result: SelectOption[];
  SuccessMessage: string;
}

export interface GetDistrictsForDoctorsVoResDTO {
  Error: ErrorDTO;
  Result: SelectOption[];
  SuccessMessage: string;
}

export interface ClinicalSchReportDataDTO {
  StoreIds: number[];
  UserIds: number[];
  FromTime: string;
  ToTime: string;
}

export interface SchedulerMultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
  displayCode: boolean;
}

export interface GetCSReportResponseDTO {
  Error: ErrorDTO;
  Result: ReportDataResultDTO;
  SuccessMessage: string;
}

export interface ReportDataResultDTO {
  Results: ReportDataDetailsDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface ReportDataDetailsDTO {
  Id: number;
  Store: StoreDetailsDTO;
  DoctorName: string;
  ShiftDate: string;
  FromTime: string;
  ToTime: string;
  BreakStartTime: string | null;
  BreakEndTime: string | null;
  DayOfWeek: string;
}

export interface StoreDetailsDTO {
  Id: number;
  StoreNumber: string;
  PosDescription: string;
  WebDescription: string;
}

export interface ReportEmployeeListResposneDTO {
  Error: ErrorDTO;
  Result: ReportEmployeeDetailsDTO[];
  SuccessMessage: string;
}

export interface ReportEmployeeDetailsDTO {
  userId: number;
  FullName: string;
}
