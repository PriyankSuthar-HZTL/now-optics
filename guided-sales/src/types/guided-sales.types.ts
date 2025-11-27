import { PatientDetailsForm } from "./patient-details.types";

export interface MeetingDetails{
    meetingId: string;
    patient: PatientDetailsForm
}

export interface PDResultData {
    OD_PD: number;
    OS_PD: number;
    OU_PD: number;
    image: string;
}

export interface FHResult {
    left_eye_progressive: number;
    left_eye_bifocal: number;
    right_eye_progressive: number;
    right_eye_bifocal: number;
    shimg: string;
    left_eye_threshold_image: string;
    right_eye_threshold_image: string;
}


export interface Message {
     threadId: string;
     sender: {
         kind: string
         communicationUserId: string
    };
    senderDisplayName: string;
    recipient: {
        kind: string;
        communicationUserId: string;
    },
    id: string;
    createdOn: string;
    version: string;
    type: string;
    message: string;
    metadata: any;
    attachments: any[]
}


export interface EncryptDataType {
    communicationUserId: string;
    threadId: string;
    patientId: string;
    patientName: string;
    email: string;
    phone: string;

}

export interface MeetingEvent {
  eventType: string;
  patientId: string | null;
  userId: string | null;
  storeId: 1;
  patientAcsUniqueIdentifier: string;
  patientFirstName: string;
  patientEmail: string;
  patientPhoneIsd: string;
  patientPhone: string;
  guidedSaleMeetingUrl: string;
  guidedSaleThreadId: string;
}