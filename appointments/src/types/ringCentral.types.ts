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

export interface RingCentralCallReportDTO {
  Id: number;
  PatientNoteId: number | null;
  AppointmentId: number | null;
  ReasonForCallId: number | null;
  Remark: string | null;
}

export interface AddNewNoteType {
  patientNoteCategoryId: number | null;
  note: string;
  isManualAction: boolean;
  patientId: number;
  orderId?: number;
  createdAtStoreId: number;
}

export interface RingCentralFormDTO {
  ReasonForCall: number | string | null;
  Remark?: string | null;
}

export interface ReasonDTO {
  Description: string;
  Id: string;
  Code: string;
}

export interface RingCentralCallDataDTO {
  Id: number | null;
  PatientId: number | null;
  AcceptedUserId: number | null;
  PhoneNumber: string;
  Status: string | "Proceeding " | "VoiceMail " | "Disconnected";
  StoreNumber: string | null;
  StoreId?: number | null;
}

export interface RingCetnralAcceptPayloadDTO {
  Id: string;
  AcceptedUserId: string;
}

//Call notification snackbar message type.
export interface SnackbarMessage {
  message: string;
  key: number;
}
