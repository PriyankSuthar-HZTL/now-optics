export interface TabletCheckinDTO {
  Id: number;
  AppointmentStatus: string;
  AppointmentTime: string;
  FirstName: string;
  LastName: string;
  Dob: string;
  AppointmentType: string;
  DobString: string;
  IsNewPatient: boolean;
  ArrivedStatusId: number;
  IsIntakeCompleted: boolean;
  IsArrived: boolean;
  EncryptedAppointmentId: string;
}
