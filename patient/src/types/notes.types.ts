export interface NoteType {
  Id: number;
  IsActive: boolean;
  IsAlertSet: boolean;
  IsArchived: boolean;
  PatientId: number;
  Date: string;
  OrderNumber: number | null;
  Category: string;
  Summary: string;
  CreatedBy: string;
  UserRole: string | null;
  ModifiedBy: string;
  IsManualArchiveAllowed: boolean;
}

export interface AddNotesType {
  category: number | null;
  note: string;
  datetime: string | any;
}

export interface NoteCommentsType {
  Comment: string;
  CreatedBy: string;
  Date: string;
  Id: number;
  PatientNoteId: number;
}

export interface AddCommentsType {
  note: string;
}

export interface AddNotesModalProps {
  patientId: number;
  modalOpen: boolean;
  getNotes: () => void;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface AddCommentsModalProps {
  modalOpen: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  category: string;
  currentNoteId: number;
  currentNote: NoteType | undefined;
}

export interface AddNewNoteType {
  patientNoteCategoryId: number | null;
  note: string;
  isManualAction: boolean;
  patientId: number;
  orderId?: number;
  createdAtStoreId: number;
}

export interface AddNewCommentType {
  patientNoteId: number;
  comment: string;
  createdAtStoreId: number | null;
}
