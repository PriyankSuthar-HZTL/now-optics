

import React, { ReactElement, ReactNode } from "react";
import { Dayjs } from "dayjs";
import {
  MasterLookUpResultDTO,
  ResponseByDateDTO,
  VoDistrictAvailabilityDTO,
  VoStoreAvailabilityDTO,
} from "./doctorSchedulerSevice.types";
import { UseFormHandleSubmit } from "react-hook-form";
import {
  GetPatientAppointmentsResponseDTO,
  GetappointmentByIdResultDTO,
} from "./appointmentsService.types";
import { SchedulerStoreSelectActionTypeDTO } from "../../../host/src/types/SideBar.types";

// Common Interface & types start;
export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
// Common Interface & types end;

export interface KeyIndiactorDTO {
  label: string;
  icon: ReactElement;
}
export type SchedulerDoctorsInfoProps = {
  onSiteDoctorName: string;
  remoteDoctorName: string;
};

export interface SchedulerDataDTO {
  TaskID: number;
  Title: string;
  subTitle: string;
  Description: string;
  StartTimezone: null;
  Start: string;
  End: string;
  EndTimezone: null;
  RecurrenceRule: string | null;
  RecurrenceID: null;
  RecurrenceException: null;
  isAllDay: boolean;
  RoomID?: number;
  PersonID?: number;
  availability: string;
  appintmentType: string;
  hasSpecialNeeds?: boolean;
  examType?: examTypeDTO;
  appointmentStatus?: AppointmentStatusDTO;
  doubleBook: string;
}

export type examTypeDTO = "EYE" | "NON-EYE" | "CONTACT-LENS" | string;

export type AppointmentStatusDTO =
  | "ARRIVED"
  | "CONFIRMED"
  | "IN-PROGRESS"
  | "COMPLETED"
  | "CANCELED"
  | "NO-SHOW"
  | string;

export type SchedulerData = SchedulerDataDTO[];

export interface SchedulerSampleData {
  id: number;
  start: string | Date;
  startTimezone: string | null;
  end: string | Date;
  endTimezone: string | null;
  isAllDay: boolean;
  title: string;
  subTitle: string;
  description: string;
  recurrenceRule: string | null;
  recurrenceId: string | null;
  recurrenceExceptions: string | null;
  availability: string;
  appintmentType: string;
  hasSpecialNeeds?: boolean;
  examType?: examTypeDTO;
  appointmentStatus?: AppointmentStatusDTO;
  doubleBook: string;
}

export interface CustomModelFieldsDTO {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string;
  recurrenceRule: string;
  recurrenceId: string;
  recurrenceExceptions: string;
}

export interface KeyIndicatorsDTO {
  KEY_INDICATORS: string;
  TIME_SLOT: string;
  PAST_TIME: string;
  RESERVED: string;
  AVAILABLE: string;
  NOT_AVAILABLE: string;
  EXAM_TYPE: string;
  EYE_EXAM: string;
  CONTACT_LENS_EXAM: string;
  NON_EYE_EXAM: string;
  SPECAIL_NEEDS: string;
  STATUS: string;
  ARRIVED: string;
  CONFIRMED: string;
  IN_PROGRESS: string;
  COMPLETED: string;
  CANCELED: string;
  NO_SHOW: string;
}

export interface SchedulerNotesDTO {
  heading: string;
  doctorNote: string;
  contactNote: string;
  faceMaskNote: string;
  landMarkNote: string;
}

export interface SchedulerDoctorsDTO {
  heading: string;
  onSite: DoctorInfoDTO;
  remote: DoctorInfoDTO;
}

export interface DoctorInfoDTO {
  label: string;
  iconName: string;
}

export interface SchedulerTabsDTO {
  ariaLebelBy: string;
  tabs: SchedulerTabDTO[];
}

export interface SchedulerTabDTO {
  label: string;
  index: number;
}

export interface SchedulerDTO {
  resources: ResourceDTO[];
  group: GroupDTO;
  numberOfDays: number;
  slotDuration: number;
  slotDivisions: number;
  startTime: string;
  endTime: string;
  workDayStart: string;
  workDayEnd: string;
  // Walking appointment
  dialogTitle: string;
  storeName: string;
  storeNameValue: string;
  storeId: number | string;
  storeIdValue: string;
  changeStore: string;
  searchPatient: string;
  searchPatientTabIndex: number;
  searchPatientPlaceHolder: string;
  appointmentDetails: string;
  appointmentDetailsTabIndex: number;

  walkinTabPanelRole: string;
  walkinTabPanelId: string;
  walkinTabId: string;
  walkinTabsPanelAriaLabelBy: string;
  ariaControls: string;

  FULL_DAY: number;
  MORNING: number;
  AFTERNOON: number;
  EVENING: number;
  NO_PATIENT_FOUND: string;
  CREATE_NEW: string;
}

export interface GroupDTO {
  resources: string[];
  orientation: "vertical" | "horizontal";
}

export interface ResourceDTO {
  name: string;
  data: ResourceDataDTO[];
  field: string;
  valueField: string;
  textField: string;
  colorField: string;
}

export interface ResourceDataDTO {
  text: string;
  value: string;
}

export interface AppointmentsDTO {
  HOME: string;
  APPOINTMENTS: string;
  SEE_DETAILS: string;
  LINKS: LinkType[];
}

export interface LinkType {
  label: string;
  href: string;
}

export interface ShedulerSlotOptionsPropsDTO {
  open: boolean;
  isItPastTimeAppt: boolean;
  onClose: () => void;
  anchorEle: null | HTMLDivElement;
  dataItem: SchedulerDataItemDTO;
}

export interface ShedulerPasteCancelPropsDTO {
  open: boolean;
  onClose: () => void;
  anchorEle: null | HTMLDivElement;
  dataItem: SchedulerDataItemDTO;
}

export interface ShedulerSlotOptionsDTO {
  PATIENT_DETAILS: string;
  EDIT: string;
  DOUBLE_BOOK: string;
  RESHUDULE: string;
  CHANGE_STATUS: string;
  CHANGE_STORE: string;
  VIEW_APPOINTMENT_HISTORY: string;
  ARRIVED: string;
  CANCELLED: string;
  NO_SHOW: string;
  UPDATE: string;
  CANCEL: string;
}

export interface SchedulerCustomItemConstantsDTO {
  NOT_AVAILABLE: string;
  AVAILABLE: string;
  PAST_TIME: string;
  RESERVED: string;
  EYE: string;
  NON_EYE: string;
  CONTACT_LENS: string;
  ARRIVED: string;
  CONFIRMED: string;
  IN_PROGRESS: string;
  COMPLETED: string;
  CANCELED: string;
  NO_SHOW: string;
}

export interface AppointmentsDetailsDTO {
  appointmentsForToday: string;
  totalAppointments: string;
  others: string;
  inProgress: string;
  complete: string;
  cancelled: string;
  noShow: string;
}

export interface AppointmentsDetailsDataDTO {
  appointmentsForToday: string;
  totalAppointments: number;
  others: number;
  inProgress: number;
  complete: number;
  cancelled: number;
  noShow: number;
}

export interface AppointmentsDetailsPropsDTO {
  date: Dayjs;
  open: boolean;
  handleClose: () => void;
}
// appointment Details constant type;

export interface AppointmentDetailsDataDTO {
  patientName: string;
  reference: number;
  patientAge: number;
  phoneNumber: number;
  appointmentDateTime: string;
  appointmentType: SelectDTO[];
  onSiteDoctor: SelectDTO[];
  reasonForInHouseVisit: SelectDTO[];
  specialNeeds: SelectDTO[];
  note: string;
  callReference: string;
}

export interface SelectDTO {
  key: number;
  value: string;
}

// common components

export interface CustomInputDTO {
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
  [x: string]: any;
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

export interface PendingReshedulePropsDTO {
  open: boolean;
  handleClose: () => void;
}

interface HeadTypeDTO {
  NAME: string;
}

export interface PendingRescheduleDataDTO {
  storeInfo: {
    storeName: string;
    storeId: string;
  };
  data: PendingRescheduleTableDataDTO[];
}

export interface PendingRescheduleTableDataDTO {
  id: number;
  appointmentTime: string;
  patientName: string;
  reference: number;
  phoneNumber: string;
  appointmentType: string;
  onSiteDoctor: string;
  reasonForInHouseDoctorVisit: string;
  action?: string;
}

export interface CustomDatePickerDTO {
  TODAY: string;
}
export interface AppointmentHistoryDTO {
  ID: string;
  HISTORY: string;
  ITEMS_PER_PAGE: string;
  HEADERS: HEADTYPE[];
}

interface HEADTYPE {
  HEADNAME: string;
}

export interface appointmentHistoryDataDTO {
  id: number;
  addedOn: string;
  createdAt: string;
  employeeName: string;
  bookingSource: string;
  details: string;
}

export interface PatientCheckInModalPropsDTO {
  open: boolean;
  handleClose: () => void;
}

export interface PatientCheckInTableDataDTO {
  id: number;
  status: PatientCheckInStatusDTO;
  appintmentTime: string;
  firstName: PatientCheckInFirstNameDTO;
  lastName: string;
  dob: string;
  phoneNumber: string;
  appointmentType: string;
  onSiteDoctor: string;
  inTakeForm: PatientCheckInInTakeFormDTO;
  isActive: boolean;
}

export interface PatientCheckInStatusDTO {
  status: string;
  isEditable: boolean;
}

export interface PatientCheckInFirstNameDTO {
  firstName: string;
  isNew: boolean;
}

export interface PatientCheckInInTakeFormDTO {
  isfilled: boolean;
  actionName: string;
}

export interface AddNewPatientPropsDTO {
  open: boolean;
  handleClose: () => void;
}

export interface CountyCodeDTO {
  key: number;
  name: string;
  value: string;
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
export interface SchedulerTabsProps {
  selectedTab: number;
  handleTabChange: (event: React.SyntheticEvent, tabIndex: number) => void;
}

export interface AddNewPatientFormDTO {
  firstName: string;
  lastName: string;
  dob: Dayjs;
  countryCode: string;
  mobileNumber: number | null;
  email: string;
  zipCode: string;
}

export interface DoctorSchedulerTableHead {
  id: string;
  name: string;
  dateValue: string;
  isToday: boolean;
}

export interface DoctorTableData {
  id: number | null;
  employeeName: EmployeeNameInfoDTO;
  sunday: DoctorDayShiftInfoDTO[];
  monday: DoctorDayShiftInfoDTO[];
  tuesday: DoctorDayShiftInfoDTO[];
  wednesday: DoctorDayShiftInfoDTO[];
  thursday: DoctorDayShiftInfoDTO[];
  friday: DoctorDayShiftInfoDTO[];
  saturday: DoctorDayShiftInfoDTO[];
  [x: string]: any;
}

export interface DoctorDayShiftInfoDTO {
  IsRecurring: boolean;
  IsDoctorSchedule: boolean;
  slotId?: number | string;
  scheduleDate: string;
  shiftStartTime: string;
  shiftEndTime: string;
  IsEditable: boolean; //for the break hours editing
  IsCancelable: boolean; //for the slot if it is editable or not.
  breakStartTime: string;
  breakEndTime: string;
  breakType: string;
  // recurrence custom option realted keys.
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
  VoStoreAvailability: VoStoreAvailabilityDTO[] | null;
  VoDistrictAvailability: VoDistrictAvailabilityDTO[] | null;
  ClinicalScheduleId: number | null;
}

export interface EmployeeNameInfoDTO {
  id?: number | null;
  name: string;
  hours: string;
  IsDoctor: boolean;
}

export interface DateRangeDTO {
  startDate: Dayjs;
  endDate: Dayjs;
}

export interface DoctorSchedulerSearchFormDTO {
  searchByName: string;
}

export interface WeekDateRangePickerPropsDTO {
  startDate: Dayjs;
  setStartDate: (newValue: Dayjs) => void;
  noOfFutureDaysAllowed: number;
  noOfPastDaysAllowed: number;
}

export interface AddDoctorShiftFormDTO {
  desgination: string;
  selectedDoctorId: string;
  scheduleFor: string;
  fromDate: Dayjs;
  toDate: Dayjs;
  onSiteShiftStartTime: Dayjs | null;
  onSiteShiftEndTime: Dayjs | null;
  breakStartTime: Dayjs | null;
  breakEndTime: Dayjs | null;
  StoreIds?: number[] | null;
  DistrictIds?: number[] | null;
}

export interface AddShiftRecurrenceDataDTO {
  IsRecurring: boolean;
  RecurringPeriodTypeId: number;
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

export interface AppointmentModalPropsDTO {
  open: boolean;
  handleClose: () => void;
  modalHeading: string;
  modalConent: React.ReactNode;
  footerContent: React.ReactNode | null;
  customClass?: string;
}

export interface AddShiftPropsDTO {
  addShiftOpen: boolean;
  setAddShift: React.Dispatch<React.SetStateAction<boolean>>;
  reFetchData: () => void;
  startDate: Dayjs;
  noOfFutureDaysAllowed: number;
  maximumAllowedBreakHourInMin: number;
  isUsedForVOSchedule: boolean;
}
export interface WeekDayDTO {
  id: number;
  name: string;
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

export interface CustomRecurrencePropsDTO {
  openPopOver: boolean;
  setOpenPopOver: (value: boolean) => void;
  anchorElement: HTMLElement | null;
  recurrenceTypes: MasterLookUpResultDTO[] | null;
  setRecurrenceData: React.Dispatch<
    React.SetStateAction<AddShiftRecurrenceDataDTO>
  >;
  updateEndDate: (date: Dayjs) => void;
  fromDate: Dayjs;
  toDate: Dayjs;
  numberOfFutureDaysAllowed: number;
  recurrenceData: AddShiftRecurrenceDataDTO;
}

export interface CustomButtonPropsDTO {
  clickHandler: () => void;
  buttonLabel: string;
  customClass?: string;
  buttonType: Buttontype;
}

export enum Buttontype {
  Primary = "Primary",
  Secondary = "Secondary",
}

export interface CustomInputNumberPropsDTO {
  maxValue?: number;
  minValue?: number;
  value: number;
  disabled?: boolean;
  setValueHandler: (value: number) => void;
  [x: string]: any;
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

export interface DoctorSchedulerContextDataDTO {
  employeeInfo: EmployeeNameInfoDTO;
  slotInfo: DoctorDayShiftInfoDTO | null;
  date?: Dayjs;
}

export interface DoctorSchedulerContextDTO {
  data: DoctorSchedulerContextDataDTO | null;
  setData: (data: DoctorSchedulerContextDataDTO | null) => void;
  clearData: () => void;
}

export interface DoctorSchedulerToolsPropsDTO {
  setSearchKey: React.Dispatch<React.SetStateAction<string>>;
  addShiftModalOpen: boolean;
  setAddShiftModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  reFetchData: () => void;
  showAddShift: boolean;
  startDate: Dayjs;
  noOfFutureDaysAllowed: number;
  maximumAllowedBreakHourInMin: number;
  isViewModeOnly: boolean;
  isUsedForVOTable: boolean;
}

export interface DesginationDTO {
  designationId: number;
  designationName: string;
}

export interface ScheduleForDTO {
  name: string;
  value: string;
}

export interface MonthlyOptionDTO {
  monthDateValue: number;
  name: string;
  id: number;
}

export interface WeekDaysRecurrenceDTO {
  Sunday: boolean;
  Monday: boolean;
  Tuesday: boolean;
  Wednesday: boolean;
  Thursday: boolean;
  Friday: boolean;
  Saturday: boolean;
}

export interface EditShitconfirmationDialogPropsDTO {
  isBatchEdit: boolean;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleEditOptionChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: UseFormHandleSubmit<AddDoctorShiftFormDTO, undefined>;
  saveButtonHandler: (data: AddDoctorShiftFormDTO) => void;
}

export interface DSCancelShiftPromptPropsDTO {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  reFetchData: () => void;
  isScheduleForVO: boolean;
}

export interface ResonForCancellationFormDTO {
  reasonID: string;
}

export interface DoctorSchedulerConextPropsDTO {
  children: React.ReactNode;
  [x: string]: any;
}

export interface AddEditScheduleAlertContextDTO {
  alerts: string[] | null;
  addAlerts: (data: ResponseByDateDTO[]) => void;
  clearAlerts: () => void;
}

// Schdeuler Component props
export interface SchedulerComponentPropsDTO {
  date: Dayjs;
  setDate: React.Dispatch<React.SetStateAction<Dayjs>>;
}

export interface AppointmentStatusStateDTO {
  total: number;
  other: number;
  canceled: number;
  inProgress: number;
  noShow: number;
  reScheduled: number;
  completed: number;
}

export interface CustomDatePickerPropsDTO {
  date: Dayjs;
  dateChangeHandler: (newDate: Dayjs) => void;
}

export interface ChangeStoreReschedulePromptPropsDTO {
  open: boolean;
  setOpenClose: React.Dispatch<React.SetStateAction<boolean>>;
}

// Scheduler resources type

export type SchdeulerResourcesDTO = SchdeulerResources[];

export interface SchdeulerResources {
  name: string;
  data: SchdeulerResourceDataType[];
  field: string;
  valueField: string;
  textField: string;
  colorField: string;
}

export interface SchdeulerResourceDataType {
  examRoomTitle: string;
  examRoomId: number;
}

//scheduler appointment data type

export interface SchedulerDataItemDTO {
  id: number | null | string;
  start: string | Date;
  startTimezone: string | null;
  end: string | Date;
  endTimezone: string | null;
  isAllDay: boolean;
  title: string;
  description: string;
  recurrenceRule: string | null;
  recurrenceId: string | null;
  recurrenceExceptions: string | null;
  availability: string;
  examRoom: number | null;
  hasSpecialNeeds?: boolean;
  examType?: examTypeDTO;
  appointmentStatus?: AppointmentStatusDTO;
  doubleBook?: string;
  isReservation: boolean;
  isTimePassed: boolean;
  isDummySlot: boolean;
  laneId: string | number;
  isMaximumDoubleBookingLeft: boolean;
  slotIntervalTime: number;
  schedulerStartTime: Dayjs | null;
  schedulerEndTime: Dayjs | null;
  isOnlySlotSelection?: boolean;

  patientId: number | null;
  appointmentStatusId?: number | null;
  appointmentStatusCategoryId: number | null;
  appointmentStatusCategoryCode: string | null;
  isNonEyeExamType: boolean;
  appointmentTypeId: number | null;

  backgroundColor: string;
  onSiteDoctorRequired: boolean;
  associatedWithStoreId: number | null;

  addPastAppointmentUpto: string;
  editPastAppointmentUpto: string;
  currentTimeAsPerServer: string;
  pastDateTimeValueAllowed: string; //this will be (currentTimeAsPerServer - AddPastAppointmentUpTo) common for all the appointments;
  notes: string;
}
export type Order = "asc" | "desc";

export type TableHeaderOptions = {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string;
};

export type SchedulerOrientation = "horizontal" | "vertical";

export interface PhoneNumber {
  PhoneNumber: string;
  Type: string;
}

export interface StoreHourInputDateDTO {
  Id: number;
  ScheduleDate: string;
  OpenAt: string;
  CloseAt: string;
}

export interface StoreDataDTO {
  AddressLine1: string;
  BrandName: string;
  City: string;
  CloseAt: string | null;
  Distance: number | null;
  HasSameDayDelivery: boolean;
  IsOnSiteDoctorAvailable: boolean | null;
  IsSpeakSpanish: boolean | null;
  LandMarks: string;
  Id: number;
  Latitude: number;
  Longitude: number;
  OpenAt: string | null;
  PhoneNumber: PhoneNumber[];
  StateCode: string;
  StoreNumber: string;
  StoreOpeningDateTime: string;
  TimeZone: string;
  TimeZoneCode: string;
  TotalCount: number;
  WebDescription: string;
  WorkingHours: StoreHourInputDateDTO[];
  ZipCode: string;
}

export interface SchedulerAddAppointmentPropsDTO {}

export interface SchedulerAppointmentDetailsPropsDTO {
  slotInfoData: SchedulerDataItemDTO; //for getting the examp type, lane type and appointment time;
  patientData: PatientDataDTO; //for getting the patient info.
  appointmentDetails: GetappointmentByIdResultDTO; // for getting the appointment info.
  closeModal: () => void;
  isEdit: boolean;
  isReschedule: boolean;
  selectedStoreId: number;
}

export interface SchedulerAppointmentFormDTO {
  PatientName: string;
  Reference: string;
  PatientAge: number;
  PhoneNumber: string;
  AppointmentTypeId: string;
  AppointmentDateAndTime: Dayjs | null;
  OnSiteDoctorRequired: string;
  ReasonForInHouseDoctor: string;
  SpecialNeedsId: string;
  Notes: string;
  CallReferenceNumber: number | null;
}

export interface AddEditAppointmentContextDTO {
  isChanged: boolean;
  setIsChanged: (isChanged: boolean) => void;
  reservationId: number | null;
  setReservationId: React.Dispatch<React.SetStateAction<number | null>>;
  isDoneAddEdit: boolean;
  setIsDoneAddEdit: React.Dispatch<React.SetStateAction<boolean>>;

  // new changes.
  storeId: number | null;
  selectedStoreData: StoreDataDTO | null;
  setSelectedStoreData: (storeData: StoreDataDTO) => void;
  appointmentId: number | null;
  setAppointmentId: (appointmentId: number) => void;
  schedulerSlotData: SchedulerDataItemDTO | null;
  setSchedulerSlotData: (slotData: SchedulerDataItemDTO) => void;
  openAddEditModal: boolean;
  setOpenCloseAddEditModal: (value: boolean) => void;
  reSetAddEditContext: () => void;
  isEdit: boolean;
  isReschedule: boolean;
  setIsEdit: (value: boolean) => void;
  setIsReschedule: (value: boolean) => void;
  deleteReservationHandler: (callback: Function) => void;
}

export interface SideBarContextDTO {
  sideBarOpen: boolean;
  setSidBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  changeStoreOpen: boolean;
  setChangeStoreOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedStoreId: string;
  storeData: StoreDataDTO | null;
  setStoreData: React.Dispatch<React.SetStateAction<StoreDataDTO | null>>;
  openReschedulePrompt: boolean;
  setOpenCloseReschedulePrompt: React.Dispatch<React.SetStateAction<boolean>>;
  secondaryStoreData: StoreDataDTO | null;
  setSecondaryStoreData: React.Dispatch<
    React.SetStateAction<StoreDataDTO | null>
  >;
  changeStoreSelecteCallBack: (
    data: StoreDataDTO,
    actionType: SchedulerStoreSelectActionTypeDTO
  ) => void;
  resetContext: () => void;

  actionType: SchedulerStoreSelectActionTypeDTO;
  setActionType: (action: SchedulerStoreSelectActionTypeDTO) => void;
}

export interface PatientDataDTO {
  patientId: number;
  patientName: string;
  patientPhoneNumber: string;
  patientAge: number;
  createdAtStoreNumber: number;
}

export interface ChangeStoreAppReschedulerContextDTO {
  selectedStoreId: number | null;
  selectedStoreData: StoreDataDTO | null;
  setSelectedStoreData: (storeData: StoreDataDTO) => void;
  appointmentId: number | null;
  setAppointmentId: (appointmentId: number) => void;
  schedulerSlotData: SchedulerDataItemDTO | null;
  setSchedulerSlotData: (slotData: SchedulerDataItemDTO) => void;
  date: Date | null;
  setDate: (date: Date) => void;
  isSlotSelected: boolean;
  reSetContext: () => void;
  openRescheduleModal: boolean;
  setOpenCloseRescheduleModal: (value: boolean) => void;
  actionType: SchedulerStoreSelectActionTypeDTO;
  setActionType: (action: SchedulerStoreSelectActionTypeDTO) => void;
}

export type HeadingTypePatientCheckInDTO = {
  NAME: string;
  ID: string;
  IsSortingAllowed: boolean;
};

export interface CutPasteAppointmentContextDTO {
  isAppointmentSelected: boolean;
  selectedAppointmentData: GetappointmentByIdResultDTO | null;
  setAppointementId: (id: number) => void;
  targetedSlotData: SchedulerDataItemDTO | null;
  setTargetedSlotData: React.Dispatch<
    React.SetStateAction<SchedulerDataItemDTO | null>
  >;
  isPasted: boolean;
  resetCutPasteAppointmentContext: () => void;
  isCutPaste: boolean;
  isDragDrop: boolean;
  setIsDragDrop: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface SchedulerSetupDTO {
  startTime: string;
  endTime: string;
  slotInterval: number;
  serverDateTime: Dayjs;
}

export interface DocsInfoTypeDTO {
  onSiteDoctorName: string;
  remoteDoctorName: string;
}

export type ChangeStatusChecBoxEleDTO = {
  name: string;
  id: number;
  isChecked: boolean;
};

export interface AppointmentsOfPatientPromptPropsDTO {
  open: boolean;
  onClose: () => void;
  yesClickHandler: () => void;
  noClickHandler: () => void;
  data: GetPatientAppointmentsResponseDTO | null;
}

export interface SchedulerSetupDTO {
  startTime: string;
  endTime: string;
  slotInterval: number;
  serverDateTime: Dayjs;
}

export interface DocsInfoTypeDTO {
  onSiteDoctorName: string;
  remoteDoctorName: string;
}

export interface SchedulerCustomContentPropsDTO {
  dataItem: SchedulerDataItemDTO;
}
