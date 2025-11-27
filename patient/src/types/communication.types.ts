export type PreferenceType = {
  Id: number;
  Type: string;
  TypeDetails: string;
  Email: boolean;
  Sms: boolean;
  Call: boolean;
  DateTime: string;
  IsModifiedByPatient: boolean;
  Associate: string;
};

export type UpdateMarketPayload = {
  PatientId?: number;
  IsAllowedToCall?: boolean;
  IsAllowedToGetEmail?: boolean;
  IsAllowedToGetSmsNotifications?: boolean;
};

export type MarketMessageType = {
  Call: boolean;
  DateTime: string;
  Email: boolean;
  Id: number;
  IsModifiedByPatient: boolean;
  ModifiedBy: string;
  PatientCommunicationPreferenceId: number;
  PatientId: number;
  Sms: boolean;
};

export type ActivityType = {
  Channel: string;
  EmailSentOn: string;
  Id: number;
  NotificationMessage: string;
  SmsSentOn: string;
  Status: string;
  LastCommunicationSentDate: string;
};
