import { Dayjs } from "dayjs";

export interface ErrorDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}

export interface GetAppointDaySummaryResponseDTO {
  Error: ErrorDTO;
  Result: AppointmentsByStatusDTO[];
  SuccessMessage: string;
}

export interface AppointmentsByStatusDTO {
  Id: number;
  Name: string;
  Count: number;
  Code: string;
}

export interface TableQueryParamsDTO {
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
  filters?: string;
}

export interface GetPendingRescheduleResponseDTO {
  Error: ErrorDTO;
  Result: PendingRescheduleArrayDTO;
  SuccessMessage: string;
}

export interface PendingRescheduleArrayDTO {
  Results: PendingRescheduleDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface PendingRescheduleDTO {
  Id: number;
  AppointmentTime: string;
  PatientName: string;
  Reference: string;
  PhoneNumber: string;
  AppointmentType: string;
  OnSiteDoctor: boolean;
  ReasonForInHouseDoctorVisit: any;
  PatientId: number;
}

export interface PatientCheckInResponseDTO {
  Error: ErrorDTO;
  Result: PatientCheckInArrayDTO;
  SuccessMessage: string;
}

export interface PatientCheckInArrayDTO {
  Results: PatientCheckInDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface PatientCheckInDTO {
  Id: number;
  AppointmentStatus: string;
  AppointmentStatusId: number;
  AppointmentTime: string;
  FirstName: string;
  LastName: string;
  BookingSource: string;
  Dob: string;
  PrimaryPhoneWithIsd: string;
  AppointmentType: string;
  DoctorReason: any;
  IntakeId: number;
  IsIntakeComplete: boolean;
  IsNewPatient: boolean;
  PatientId: number;
}
// Get all appointments

export interface GetAllAppointmentsForDateResponseDTO {
  Error: ErrorDTO;
  Result: AppointmentsResultDTO;
  SuccessMessage: string;
}

export interface AppointmentsResultDTO {
  StoreId: number;
  StartTime: string;
  EndTime: string;
  CurrentDateTimeAsPerStore: string;
  AddPastAppointmentUpto: string;
  EditPastAppointmentUpto: string;
  TimeSlotInterval: number;
  ExamRoomData: ExamRoomDTO[];
}

export interface ExamRoomDTO {
  StoreExamRoomId: number;
  Title: string;
  TimeSlots: TimeSlot[];
  MaximumDoubleBookingAllowed: number;
}

export interface TimeSlot {
  ScheduleTime: string;
  IsAvailable: boolean;
  Lane: string;
  DoubleBookingAllowed: number;
  AppointmentData?: AppointmentDetailDTO[];
  ReservationData?: ReservationDataDTO[];
}

export interface AppointmentDetailDTO {
  AppointmentId: number;
  PatientId: number;
  PatientName: string;
  AppointmentType: string;
  OnSiteDoctorRequired: boolean;
  ReasonForInHouseDoctor: any;
  SpecialNeeds: string;
  AppointmentStatus: string;
  AppointmentStartDateTime: string;
  PendingForReschedule: boolean;
  AppointmentStatusId: number;
  AppointmentTypeId: number;
  IsNonEyeExamType: boolean;
  AppointmentStatusCategoryId: number;
  AppointmentStatusCategoryCode: string;
  BackgroundColor: string;
  Notes: string;
}

export interface ReservationDataDTO {
  ReservationId: number;
  ReservedById: number;
  ReservedByName: string;
  AppointmentStart: string;
  AppointmentType: string;
  BackgroundColor: string;
}

//

export interface GetAppointementStatuesDTO {
  Error: ErrorDTO;
  Result: StatusDTO[];
  SuccessMessage: string;
}

export interface StatusDTO {
  Id: number;
  Name: string;
  IsInProgressStatus: boolean;
  IsCompleted: boolean;
}

// Scheduler_GetAllAppointmentStatusManual

export interface SchedulerGetAllAppointmentStatusManualDTO {
  Error: ErrorDTO;
  Result: SchedulerSetUpStatusManualDTO[];
  SuccessMessage: string;
}

export interface SchedulerSetUpStatusManualDTO {
  Id: number;
  Code: string;
  Description: string;
}

// Change status of appointment

export interface ChangeAppointmentStatusResponseDTO {
  Error: ErrorDTO;
  Result: boolean;
  SuccessMessage: string;
}

// AppointmentHistoryTable DTO

export interface AppointmentsHistoryTableProps {
  Id: number;
  AppointmentId: number;
  AddedOn: string;
  CreatedAt: string;
  EmployeeName: string;
  BookingSource: string;
  Details: string;
}

export interface AppointHistoryTableResultDTO {
  Results: AppointmentsHistoryTableProps[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface GetAppointmentHistoryResponseDTO {
  Error: ErrorDTO;
  Result: AppointHistoryTableResultDTO;
  SuccessMessage: string;
}

// AppointmenttypesDTO as per lane

export interface AppoitmentTypeAsPerLaneResponseDTO {
  Error: ErrorDTO;
  Result: AppoitmentTypeAsPerLaneDTO[];
  SuccessMessage: string;
}

export interface AppoitmentTypeAsPerLaneDTO {
  Id: number;
  Name: string;
  BackgroundColor: string;
  SequenceNumber: number;
  IsNonEyeExamType: boolean;
}

// create reservation
export interface CreateReservationBodyDataDTO {
  StoreExamRoomId: string;
  AppointmentDateAndTime: string;
  AppointmentTypeId: string;
  OnSiteDoctorRequired: number;
  PatientId: number;
  AppointmentId?: number;
}

export interface CreateReservationResponseDTO {
  Error: ErrorDTO;
  Result: CreateReservationResultDTO;
  SuccessMessage: string;
}

export interface CreateReservationResultDTO {
  ReservationId: number;
  Message: string;
  StoreExamRoomId: number;
}

// delete reservation resposne

export interface DeleteReservationResponseDTO {
  Error: ErrorDTO;
  Result: string;
  SuccessMessage: string;
}

// create appointment body data DTO & response DTO
export interface CreateAppointmentBodyDataDTO {
  PatientId: string;
  StoreExamRoomId: string;
  AppointmentDateAndTime: string;
  AppointmentTypeId: string;
  OnSiteDoctorRequired: number;
  ReasonForInHouseDoctor: string | null;
  SpecialNeedsId: string | null;
  Notes: string;
  CallReferenceNumber: string;
  ReservationId: number;
  CreatedByStoreId: number;
}

export interface CreateAppointmentResponseDataDTO {
  Error: ErrorDTO;
  Result: CreateAppointmentResultDTO;
  SuccessMessage: string;
}

export interface CreateAppointmentResultDTO {
  AppointmentId: number;
  Message: string;
}

// Get appointmentment by ID

export interface GetappointmentByIdResponseDTO {
  Error: ErrorDTO;
  Result: GetappointmentByIdResultDTO;
  SuccessMessage: string;
}

export interface GetappointmentByIdResultDTO {
  Id: number;
  PatientId: number;
  PatientName: string;
  Reference: number;
  PatientAge: number;
  PhoneNumber: string;
  AppointmentDateAndTime: string;
  AppointmentType: string;
  AppointmentTypeId: number;
  OnSiteDoctorRequired: boolean;
  ReasonForInHouseDoctor: string;
  ReasonForInHouseDoctorId: number;
  SpecialNeedsId: number;
  Dob: string;
  Note: string;
  CallReference: number;
  StoreExamRoomId: number;
  FormattedPatientName: string;
}

export interface SendEmailConfirmationResponseDTO {
  Error: ErrorDTO;
  Result: string;
  SuccessMessage: string;
}

export interface GetAllExamtypeResponseDTO {
  Error: any;
  Result: GetAllExamtypeResultDTO[];
  SuccessMessage: string;
}

export interface GetAllExamtypeResultDTO {
  Id: number;
  Name: string;
  BackgroundColor: string;
  SequenceNumber?: number;
  IsNonEyeExamType: boolean;
}

export interface GetAllAppointementStatusResponseDTO {
  Error: any;
  Result: GetAllAppointementStatusResultDTO[];
  SuccessMessage: string;
}

export interface GetAllAppointementStatusResultDTO {
  Id: number;
  Name: string;
  IsInProgressStatus: boolean;
  IsCompleted: boolean;
}

export interface GetNotesWithDocInfoResponseDTO {
  Error: ErrorDTO;
  Result: NotesWithDocInfoResultDTO;
  SuccessMessage: string;
}

export interface NotesWithDocInfoResultDTO {
  OnSiteDoctorNames: any;
  RemoteDoctorNames: string;
  Notes: string[];
}

export interface GetStoresByStoreNumberResponseDTO {
  Error: ErrorDTO;
  Result: GetStoresByStoreNumberResultDTO[];
  SuccessMessage: string;
}

export interface GetStoresByStoreNumberResultDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface GetStoreDetailsByStorIdResponseDTO {
  Error: ErrorDTO;
  Result: GetStoreDetailsByStorIdResultDTO;
  SuccessMessage: string;
}

export interface GetStoreDetailsByStorIdResultDTO {
  WorkingHours: WorkingHour[];
  Id: number;
  StoreNumber: string;
  WebDescription: string;
  BrandName: string;
  AddressLine1: string;
  City: string;
  StateCode: string;
  ZipCode: string;
  PhoneNumber: PhoneNumber[];
  Latitude: number;
  Longitude: number;
  OpenAt: string;
  CloseAt: string;
  HasSameDayDelivery: boolean;
  IsOnSiteDoctorAvailable: any;
  TimeZone: string;
  IsSpeakSpanish: any;
  TimeZoneCode: string;
  LandMarks: string;
  RowNum: any;
  TotalCount: number;
  Distance: any;
  StoreOpeningDateTime: string;
}

export interface WorkingHour {
  Id: number;
  ScheduleDate: string;
  OpenAt: string;
  CloseAt: string;
}

export interface PhoneNumber {
  Type: string;
  PhoneNumber: string;
}

// Patient appointments list DTO

export interface GetPatientAppointmentsResponseDTO {
  Error: any;
  Result: GetAppointmentsOfPatientResultDTO;
  SuccessMessage: string;
}

export interface GetAppointmentsOfPatientResultDTO {
  HasAppointments: boolean;
  Appointments: PatientAppointentDTO[];
}

export interface PatientAppointentDTO {
  AppointmentStartTime: string;
  AppointmentEndTime: string;
  AppointmentType: string;
  StoreNumber: string;
  StoreName: string;
}

export interface ClinicalSchedulerReportDTO {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface CSGenerateFormDTO {
  StoreIds: number[];
  UsersIds: number[];
  FromTime: Dayjs | null;
  ToTime: Dayjs | null;
}

export interface GetDoctorsAvailbilityResDTO {
  Error: ErrorDTO;
  Result: string[];
  SuccessMessage: string;
}

export interface GetDoctorsAvailbilityReqDTO {
  StoreId: number;
  Month: number;
  Year: number;
}
