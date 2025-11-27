import { AutocompleteInputChangeReason } from "@mui/material";
import { ListDataProps, SelectOption } from "./Store.types";
import { CommonDropdownDTO } from "./userSetup.types";
import { ReactNode, SyntheticEvent } from "react";
import { Dayjs } from "dayjs";
export interface TableHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
  type: string;
  width: number;
}

export interface TabPanelPropsDTO {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface AppointmentTypesDTO {
  BackgroundColor: string;
  Id: number;
  IsNonEyeExamType: boolean;
  Name: string;
  SequenceNumber: number;
  Lane?: string;
  StoreExamRoomTypes?: string | SelectOption[];
  IsVisibleOnWebScheduler: boolean;
  IsRevenue: boolean;
  ExamTypes: SelectOption[];
  WebHelpText: string;
}

export interface AppointmentTypesFormDTO {
  name: string;
  backgroundColor: string;
  isVisibleOnWebScheduler: boolean;
  isNonEyeExamType: boolean;
  isRevenue: boolean;
  appointmentTypeStoreExamRoomTypeIds: number[];
  sequencenumber: string;
  examTypeids: number[];
  webHelpText?: string | null;
}

export interface AppointmentStatusDTO {
  Id: number;
  Name: string;
  StatusStyle: string;
  IsManualStatus: boolean;
  CanBeChangedByPatient: boolean;
  CanBeChangedByUser: boolean;
  CanBeChangedByCallCenterUser: boolean;
  Category: string;
}

export interface AppointmentStatusDetailsDTO {
  Id: number;
  Name: string;
  StatusStyle: string;
  IsManualStatus: boolean;
  CanBeChangedByPatient: boolean;
  CanBeChangedByUser: boolean;
  CategoryId: number;
  CanBeChangedByCallCenterUser: boolean;
}

export interface AppointmentStatusUpdateDTO {
  id: number;
  name: string;
  statusStyle?: string;
  isManualStatus?: boolean;
  canBeChangedByPatient: boolean;
  canBeChangedByUser: boolean;
  CategoryId: number;
  canBeChangedByCallCenterUser: boolean;
}

export interface SchedulerNotesDTO {
  Id: number;
  Note: string;
  SchedulerStoreNoteCategory: string;
  States: string;
  StoreBrands: string;
  Districts: string;
  Stores: string;
  CompanyCategories: string;
  StartDate: string;
  EndDate: string;
}

export interface SchedulerNotesForm {
  schedulerStoreNoteCategoryId: number | null;
  note: string;
  startDate: string | null;
  endDate: string | null;
  companyCategoryIds: number[];
  storeBrandIds: number[];
  stateIds: number[];
  districtIds: number[];
  storeIds: number[];
}

export interface SchedulerNotesUpdateData {
  Id: string;
  Note: string;
  StartDate: string;
  EndDate: string;
  SchedulerStoreNoteCategory: SelectOption;
  Brands: SelectOption[];
  CompanyCategories: SelectOption[];
  Districts: SelectOption[];
  States: SelectOption[];
  Stores: SelectOption[];
}

export interface SchedulerNotesCayegoryDTO {
  Id: number;
  Name: string;
  BackgroundColor: string;
  IsActive: boolean;
  SchedulerStoreNotes: SchedulerNotesDTO[];
}

export interface SchedulerNotecategoryForm {
  name: string;
  backgroundColor: string;
}

export interface DoubleBookingRulesDTO {
  Id: number;
  SchedulerType: string;
  StoreExamRoomType: string;
  DoubleBookingAllowed: number;
  ShouldStopNotAlert: boolean;
  StopOrAlertMessage: string;
  SameDayRuleTimeInMinutes: number;
  FromDate: string;
  ToDate: string;
  StartTime: string;
  EndTime: string;
  IsActive: boolean;
  DisplayNote: string;
  Stores: string;
  CompanyCategories: string;
}

export interface DoubleBookingFormData {
  shouldStopNotAlert: boolean;
  stopOrAlertMessage: string;
  schedulerTypeId: number | null;
  storeExamRoomTypeIds: number[] | null;
  doubleBookingAllowed: string;
  sameDayRuleTimeInMinutes: number | string | null;
  fromDate: string | null;
  toDate: string | null;
  startTimeHour: Dayjs | null;
  endTimeHour: Dayjs | null;
  displayNote: string;
  storeIds: number[];
  companyCategoryIds: number[];
}

export interface DoubleBookingUpdateData {
  Id: number;
  SchedulerType: SelectOption;
  StoreExamRoomTypes: SelectOption[];
  DoubleBookingAllowed: number;
  ShouldStopNotAlert: boolean;
  StopOrAlertMessage: string;
  SameDayRuleTimeInMinutes: number;
  FromDate: string;
  ToDate: string;
  StartTime: string;
  EndTime: string;
  IsActive: boolean;
  DisplayNote: string;
  Stores: SelectOption[];
  CompanyCategories: SelectOption[];
}

export interface DoubleBookingpayload {
  id?: number;
  shouldStopNotAlert: boolean;
  stopOrAlertMessage: string;
  schedulerTypeId: number | null;
  StoreExamRoomTypeIds: number[] | null;
  doubleBookingAllowed: string;
  sameDayRuleTimeInMinutes: string | number | null;
  fromDate: string | null;
  toDate: string | null;
  startTime: string | null;
  endTime: string | null;
  displayNote: string;
  storeIds: number[];
  companyCategoryIds: number[];
}

export interface AgeRestrictionRulesDTO {
  Id: number;
  StoreExamRoomType: string;
  MinimumAge: number;
  MaximumAge: number;
  IsActive: boolean;
  DisplayNote: string;
  States: string;
  AppointmentTypes: string;
  Stores: string;
  CompanyCategories: string;
}

export interface AgeRestrictionFormData {
  storeExamRoomTypeId: number | null;
  maximumAge: number | null;
  minimumAge: number | null;
  storeIds: number[];
  companyCategoryIds: number[];
  stateIds: number[];
  displayNote: string;
  appointmentTypeIds: number[];
}

export interface AgeRestrictionRuleEditData {
  Id: number;
  StoreExamRoomTypeId: number;
  MinimumAge: number;
  MaximumAge: number;
  DisplayNote: "test";
  AppointmentTypes: SelectOption[];
  States: SelectOption[];
  Stores: SelectOption[];
  CompanyCategories: SelectOption[];
}

export interface GeneralSettings {
  Id: number;
  WebBookingDefaultStoreExamRoomType: string;
  TimeslotInterval: number;
  OpeningThresholdTime: string | null;
  ClosingThresholdTime: string | null;
  LastDoubleBookingTime: string | null;
  Stores: string;
  CompanyCategories: string;
}
export interface GeneralSettingsForm {
  webBookingDefaultStoreExamRoomTypeId: number | null;
  timeslotIntervalMinutes: string;
  openingThresholdTimeHour: string;
  openingThresholdTimeMinutes: string;
  closingThresholdTimeHour: string;
  closingThresholdTimeMinutes: string;
  lastDoubleBookingTimeHour: Dayjs | null;
  companyCategoryIds: number[];
  storeIds: number[];
}

export interface GeneralSettingsPayLoad {
  id?: number;
  webBookingDefaultStoreExamRoomTypeId: number | null;
  timeslotInterval: string | null;
  openingThresholdTime: string | null;
  closingThresholdTime: string | null;
  lastDoubleBookingTime: string | null;
  companyCategoryIds: number[];
  storeIds: number[];
}

export interface GeneralSettingEditData {
  Id: number;
  WebBookingDefaultStoreExamRoomTypeId: number;
  TimeslotInterval: number;
  OpeningThresholdTime: string;
  ClosingThresholdTime: string;
  LastDoubleBookingTime: string;
  CompanyCategories: SelectOption[];
  Stores: SelectOption[];
}
export interface MultiSelectProps {
  loading: boolean;
  storeInputValue: string;
  store: CommonDropdownDTO | null;
  gridSize: number;
  handleChangeMultiselectDropDown(
    newValue: CommonDropdownDTO,
    keyName: string
  ): void;
  handleStoreInputChange(
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ): void;
  options: CommonDropdownDTO[];
  hasError: boolean;
  setStore: React.Dispatch<React.SetStateAction<CommonDropdownDTO | null>>;
  showCode: boolean;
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
export interface NonWorkingHourDTO {
  Id: number;
  StartDate: string;
  StartTime: string;
  EndDate: string | null;
  EndTime: string | null;
  Name: string;
  NoOfLanesClosed: number | null;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number | null;
  IsFullDay: boolean;
  IsRecurring: boolean;
  IsRecurringOnSunday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnSaturday: boolean;
  NumberOfRecurrence: number;
  Store: string[];
  Company: string[];
  LaneType: string[] | null;
}
export interface WorkingHourPayload {
  id?: number;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  isRecurring: boolean;
  recurringPeriodTypeId?: number;
  recurringPeriodInterval?: number;
  recurringPeriodDayNumber?: number | null;
  isRecurringOnSunday?: boolean;
  isRecurringOnMonday?: boolean;
  isRecurringOnTuesday?: boolean;
  isRecurringOnWednesday?: boolean;
  isRecurringOnThursday?: boolean;
  isRecurringOnFriday?: boolean;
  isRecurringOnSaturday?: boolean;
  numberOfRecurrence?: number;
  companyCategoryIds: number[];
  storeIds: number[];
}
export interface WorkingHourUpdateData {
  Id: number;
  StartDate: string;
  StartTime: string;
  EndDate: string | null;
  EndTime: string | null;
  IsRecurring: boolean;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number | null;
  IsRecurringOnSunday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnSaturday: boolean;
  NumberOfRecurrence: number;
  Stores: SelectOption[];
  CompanyCategories: SelectOption[];
}
export interface WorkingHourFormData {
  fromDate: string | null;
  toDate: string | null;
  startTimeHour: Dayjs | null;
  endTimeHour: Dayjs | null;
  isRecurring: boolean;
  recurringPeriodTypeId: number;
  recurringPeriodInterval: number;
  recurringPeriodDayNumber: number | null;
  isRecurringOnSunday: true;
  isRecurringOnMonday: true;
  isRecurringOnTuesday: false;
  IsRecurringOnWednesday: false;
  isRecurringOnThursday: false;
  isRecurringOnFriday: false;
  isRecurringOnSaturday: true;
  numberOfRecurrence: number;
  frequency: string;
  companyCategoryIds: number[];
  storeIds: number[];
}
export interface WorkingHourDTO {
  Id: number;
  StartDate: string;
  StartTime: string | null;
  EndDate: string;
  EndTime: string | null;
  IsRecurring: boolean;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number | null;
  IsRecurringOnSunday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnSaturday: boolean;
  NumberOfRecurrence: number;
  CompanyCategories: string[];
  Stores: string[];
}

export interface CustomSelectDTO {
  label?: string;
  items: MenuItemDTO[];
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  labelStyle?: string;
  outerStyle?: string;
  customselectclass?: string;
  custommenuliststyle?: string;
  [x: string]: any;
}
export interface MenuItemDTO {
  name: number | string;
  value: string | number;
}
export interface CustomInputNumberPropsDTO {
  maxValue?: number;
  minValue?: number;
  value: number;
  disabled?: boolean;
  setValueHandler: (value: number) => void;
  [x: string]: any;
}
export interface CustomDateInputDTO {
  label?: string;
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  labelStyle?: string;
  outerStyle?: string;
  typeOfPicker?: string;
  [x: string]: any;
}

export enum ButtonType {
  Primary = "Primary",
  Secondary = "Secondary",
}

export interface CustomButtonPropsDTO {
  clickHandler: () => void;
  buttonLabel: string;
  customClass?: string;
  buttonType: ButtonType;
}
export interface WeekDayDTO {
  id: number;
  name: string;
}
export interface MonthlyOptionDTO {
  monthDateValue: number;
  name: string;
  id: number;
}
export interface MasterLookUpResultDTO {
  Id: number;
  Code: string;
  Description: string;
}
export interface CustomRecurrencePropsDTO {
  openPopOver: boolean;
  setOpenPopOver: (value: boolean) => void;
  anchorElement: HTMLElement | null;
  recurrenceTypes: MasterLookUpResultDTO[] | null;
  setRecurrenceData: React.Dispatch<
    React.SetStateAction<AddWorkingHourRecurrenceDataDTO>
  >;
  updateEndDate: (date: Dayjs) => void;
  fromDate: Dayjs;
  toDate: Dayjs;
  numberOfFutureDaysAllowed: number;
  recurrenceData: AddWorkingHourRecurrenceDataDTO;
  customRecurrenceType?: string;
}
export interface CustomRecurrenceFormDTO {
  repeatEveryNumber: number;
  repeatEveryDuration: string;
  repeatOnDayValues: string[];
  repeatOnMonthDate: string;
  endsOn: string;
  endsOnDate: Dayjs;
  noOfOurrenceValue: number;
}
export interface AddWorkingHourRecurrenceDataDTO {
  IsRecurring: boolean;
  RecurringPeriodTypeId: number | null;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number;
  IsRecurringOnSunday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnSaturday: boolean;
  NoOfOccurrence: number;
  StartDate: string;
  EndDate: string;
}

export interface MasterLookUpResultDTO {
  Id: number;
  Code: string;
  Description: string;
}
export interface FrequencyDTO {
  name: string;
  value: string;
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
export interface NonWorkingHourUpdateData {
  Id: number;
  StartDate: string;
  StartTime: string;
  EndDate: string | null;
  EndTime: string | null;
  Name: string;
  IsFullDay: boolean;
  IsRecurring: boolean;
  RecurringPeriodTypeId: number;
  RecurringPeriodInterval: number;
  RecurringPeriodDayNumber: number | null;
  IsRecurringOnSunday: boolean;
  IsRecurringOnMonday: boolean;
  IsRecurringOnTuesday: boolean;
  IsRecurringOnWednesday: boolean;
  IsRecurringOnThursday: boolean;
  IsRecurringOnFriday: boolean;
  IsRecurringOnSaturday: boolean;
  NumberOfRecurrence: number;
  NoOfLanesClosed: number;
  Stores: SelectOption[];
  CompanyCategories: SelectOption[];
  LaneTypes: SelectOption[];
}
export interface NonWorkingHourFormData {
  name: string;
  fromDate: string | null;
  toDate: string | null;
  startTimeHour: Dayjs | null;
  endTimeHour: Dayjs | null;
  isFullDay: boolean;
  isRecurring: boolean;
  recurringPeriodTypeId: number;
  recurringPeriodInterval: number;
  recurringPeriodDayNumber: number | null;
  isRecurringOnSunday: true;
  isRecurringOnMonday: true;
  isRecurringOnTuesday: false;
  IsRecurringOnWednesday: false;
  isRecurringOnThursday: false;
  isRecurringOnFriday: false;
  isRecurringOnSaturday: true;
  numberOfRecurrence: number;
  frequency: string;
  companyCategoryIds: number[];
  noOfLanesToClose: number;
  storeIds: number[];
  laneTypes: number[];
}
export interface NonWorkingHourPayload {
  NonWorkingHourConfigId?: number;
  StartDate: string | null;
  EndDate: string | null;
  StartTime: string | null;
  EndTime: string | null;
  Name: string;
  IsFullDay: number;
  IsRecurring: number;
  RecurringPeriodTypeId?: number;
  RecurringPeriodInterval?: number;
  RecurringPeriodDayNumber?: number | null;
  IsRecurringOnSunday?: number;
  IsRecurringOnMonday?: number;
  IsRecurringOnTuesday?: number;
  IsRecurringOnWednesday?: number;
  IsRecurringOnThursday?: number;
  IsRecurringOnFriday?: number;
  IsRecurringOnSaturday?: number;
  NumberOfRecurrence?: number;
  NoOfLanesToClose?: number | null;
  CompanyCategoryIds: number[];
  StoreIds: number[];
  LaneTypes: number[];
}
export interface CustomTimePickerPropsDTO {
  label?: string;
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  labelStyle?: string;
  outerStyle?: string;
  typeOfPicker?: string;
  [x: string]: any;
}

export interface SchedulerSetupFilterForm {
  companyActionValue: string[];
  storeActionValue: string[];
  stateActionValue?: string[];
  brandActionValue?: string[];
  districtActionValue?: string[];
}
// By default this component will use for store and company category filter , other allowed filter will be brand, store, and state.
export interface MultiSelectFilterStoreCompanyProps {
  companyAction: SelectOption[];
  setSelectedCompany: React.Dispatch<React.SetStateAction<SelectOption[]>>;
  selectedCompany: SelectOption[];
  storeAction: SelectOption[];
  selectedStore: SelectOption[];
  setSelectedStore: React.Dispatch<React.SetStateAction<SelectOption[]>>;
  storeTextValue: string;
  setStoreTextValue: React.Dispatch<React.SetStateAction<string>>;
  handleSearch: (data: SchedulerSetupFilterForm) => void;
  handleClear: () => void;
  //for brand filter
  brandFilterUsed?: boolean;
  brandAction?: SelectOption[];
  setSelectedBrand?: React.Dispatch<React.SetStateAction<SelectOption[]>>;
  selectedBrand?: SelectOption[];
  //for state filter
  stateFilterUsed?: boolean;
  stateAction?: SelectOption[];
  setSelectedState?: React.Dispatch<React.SetStateAction<SelectOption[]>>;
  selectedState?: SelectOption[];
  //for district filter
  districtFilterUsed?: boolean;
  districtAction?: SelectOption[];
  setSelectedDistrict?: React.Dispatch<React.SetStateAction<SelectOption[]>>;
  selectedDistrict?: SelectOption[];
}
